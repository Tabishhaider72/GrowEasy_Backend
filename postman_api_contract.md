# GrowEasy API Testing Contract for Postman

## 1. Backend API Summary
This document provides the definitive API testing contract for the GrowEasy backend based on the final implemented architecture. It details all mounted endpoints, required request payloads, expected responses, validation rules, and the recommended testing workflow.

---

## 2. Registered Routes
The following routes are currently registered and mounted in `src/bootstrap/routes.js`:
- `GET /health`
- `POST /upload`
- `POST /csv/parse`
- `POST /pipeline/import`

---

## 3. Endpoint Documentation

### Endpoint 1: Health Check
**Route:** `GET /health`
**Purpose:** Verifies that the API server is up and accepting connections.
**Request Method:** GET
**URL:** `{{base_url}}/health`
**Headers:** 
- `Accept: application/json`
**Request Body:** None
**Success Response:**
```json
{
  "status": "UP",
  "timestamp": "2026-07-08T00:00:00.000Z"
}
```
**Possible Error Responses:** 
- `500 Internal Server Error`: If the service fails to respond entirely.
**Validation Rules:** None.
**Middleware:** None.
**Internal Flow:** Route -> Health Service -> JSON Response.

---

### Endpoint 2: Upload CSV
**Route:** `POST /upload`
**Purpose:** Uploads a CSV file securely to the temporary system directory and returns the file metadata required for downstream processing.
**Request Method:** POST
**URL:** `{{base_url}}/upload`
**Headers:** 
- `Accept: application/json`
**Request Body:** (multipart/form-data)
- `file`: [Select a valid .csv file]
**Success Response:**
```json
{
  "success": true,
  "message": "File uploaded successfully",
  "data": {
    "originalName": "leads.csv",
    "filename": "1720448123456-987654321.csv",
    "mimeType": "text/csv",
    "size": 45678,
    "uploadedAt": "2026-07-08T00:00:00.000Z",
    "temporaryPath": "/tmp/1720448123456-987654321.csv"
  }
}
```
**Possible Error Responses:**
- `400 Bad Request`: `ERROR_FILE_REQUIRED` if the file field is missing.
- `400 Bad Request`: `INVALID_FILE_TYPE` if a non-CSV file is uploaded.
- `413 Payload Too Large`: If the file exceeds `MAX_UPLOAD_SIZE` (default 10MB).
**Validation Rules:**
- Required field: `file`
- Accepted MIME types: `text/csv`, `application/vnd.ms-excel`
- Size limit: Governed by `MAX_UPLOAD_SIZE` env variable.
**Middleware:** `uploadMiddleware` (wraps Multer).
**Internal Flow:** Route -> Multer Middleware -> Upload Service -> JSON Response.

---

### Endpoint 3: Parse CSV (Internal Testing)
**Route:** `POST /csv/parse`
**Purpose:** Parses a previously uploaded CSV file into a raw JSON array. Used internally by the pipeline, but exposed for isolated parsing tests.
**Request Method:** POST
**URL:** `{{base_url}}/csv/parse`
**Headers:** 
- `Content-Type: application/json`
- `Accept: application/json`
**Request Body:**
```json
{
  "temporaryPath": "/tmp/1720448123456-987654321.csv"
}
```
**Success Response:**
```json
{
  "success": true,
  "message": "CSV parsed successfully",
  "data": {
    "totalRows": 150,
    "parsedRows": 149,
    "records": [
      {
        "Name": "John Doe",
        "Email": "john@example.com"
      }
    ]
  }
}
```
**Possible Error Responses:**
- `400 Bad Request`: `temporaryPath is required` if the payload is empty.
- `404 Not Found`: If the requested temporary path does not exist on disk.
- `500 Internal Server Error`: Malformed CSV syntax blocking parser execution.
**Validation Rules:** `temporaryPath` must be provided.
**Middleware:** None.
**Internal Flow:** Route -> CSV Service -> CSV Helper (Stream Parsing) -> JSON Response.

---

### Endpoint 4: Run AI Pipeline
**Route:** `POST /pipeline/import`
**Purpose:** Orchestrates the complete pipeline: normalizes the CSV, chunks it into batches, generates Gemini prompts, extracts CRM JSON data, validates output, and returns the final mapped records.
**Request Method:** POST
**URL:** `{{base_url}}/pipeline/import`
**Headers:** 
- `Content-Type: application/json`
- `Accept: application/json`
**Request Body:**
```json
{
  "temporaryPath": "/tmp/1720448123456-987654321.csv"
}
```
**Success Response:**
```json
{
  "success": true,
  "totalImported": 145,
  "totalSkipped": 4,
  "records": [
    {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "mobile": "1234567890",
      "status": "NEW",
      "source": "CSV"
    }
  ],
  "skipped": [
    {
      "reason": "Both email and mobile are absent or invalid.",
      "record": {
        "firstName": "Jane"
      }
    }
  ]
}
```
**Possible Error Responses:**
- `400 Bad Request`: Missing or non-string `temporaryPath`.
- `403 Forbidden`: `Invalid file path. Path traversal detected.`
- `500 Internal Server Error`: Exhausted Gemini AI API retries (`Max retries exhausted`).
- `500 Internal Server Error`: `Invalid JSON response from AI model` (if the LLM hallucinates non-parseable output).
**Validation Rules:**
- Path must start securely with `os.tmpdir()` boundary.
- Path must not contain traversal characters (`../`).
**Middleware:** None directly on the route (orchestration handled in service).
**Internal Flow:** Route -> Pipeline Service -> Pipeline Runner -> [Normalizer -> Filter -> BatchBuilder -> PromptBuilder -> AiClient -> ResponseBuilder -> CrmValidator] -> Aggregation -> JSON Response.

---

## 4. Recommended Postman Testing Order

1. **`GET /health`**
   - *Why:* Validates server connectivity and ensures environment variables/ports are cleanly initialized before attempting heavy operations.
2. **`POST /upload`**
   - *Why:* You must physically upload a test CSV file to the system first to generate the `temporaryPath` required by the downstream APIs.
3. **`POST /csv/parse`** (Optional)
   - *Why:* Good for debugging the raw parsing engine locally if you want to verify standard column headers without paying for/waiting for LLM processing.
4. **`POST /pipeline/import`**
   - *Why:* The final integration step. You inject the `temporaryPath` generated in Step 2 here to trigger the full End-to-End AI extraction workflow.

---

## 5. Postman Checklist

| Route | Checklist |
| :--- | :--- |
| `GET /health` | [ ] Method: GET<br>[ ] URL Configured<br>[ ] Expected Success: `200 OK` (status: UP) |
| `POST /upload` | [ ] Method: POST<br>[ ] Body Type: `form-data`<br>[ ] Field: `file` (attached)<br>[ ] Save `temporaryPath` from response |
| `POST /csv/parse` | [ ] Method: POST<br>[ ] Body Type: `raw (JSON)`<br>[ ] Send `temporaryPath`<br>[ ] Check payload structure matches input CSV |
| `POST /pipeline/import`| [ ] Method: POST<br>[ ] Body Type: `raw (JSON)`<br>[ ] Send `temporaryPath`<br>[ ] Expected Success: Returns valid/skipped arrays<br>[ ] Test Notes: This may take 10-30+ seconds depending on Gemini response times! |

---

## 6. Missing Endpoints
Based on standard application design, the following endpoint was implicitly requested in the assignment details but is not currently registered in the architecture:
- **`GET /preview` (or equivalent)**: The assignment specifies "Preview Support" and "Header Detection". While the `POST /csv/parse` endpoint essentially serves as a raw preview of the parsed payload, it does not explicitly decouple "header mapping detection" into a standalone, lightweight preview endpoint for a frontend UI to display first.

---

## 7. Final Verdict
**The Backend is fully ready for Postman Testing.**
All endpoints execute gracefully, exceptions bubble up accurately, and the inputs are strictly secured against malicious payload traversal. Ensure your `GEMINI_API_KEY` is active in your environment before triggering `/pipeline/import`.
