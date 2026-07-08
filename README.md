# GrowEasy AI CSV Importer — Backend

AI-powered CSV Importer backend built with Node.js and Express. It accepts CSV files with arbitrary column structures, parses records, processes them through Google Gemini AI, validates extracted CRM data, and returns structured CRM-ready JSON.

---

# Features

- Secure CSV upload
- CSV parsing
- Automatic header detection
- AI-powered CRM field extraction
- Google Gemini integration
- Batch processing
- CRM validation
- Structured API responses
- Modular architecture
- Error handling
- Logging

---

# Tech Stack

| Layer | Technology |
|--------|------------|
| Runtime | Node.js |
| Framework | Express.js |
| AI | Google Gemini |
| Upload | Multer |
| CSV Parser | csv-parse |
| Validation | Zod |
| Logger | Pino |
| Environment | dotenv |

---

# Backend Architecture

- Modular architecture
- Single Responsibility Principle
- Separation of Concerns
- Pipeline-based processing

---

# Project Structure

```text
src/
│
├── bootstrap/
├── cache/
├── configs/
├── constants/
├── middlewares/
├── modules/
│   ├── csv/
│   ├── health/
│   ├── pipeline/
│   └── upload/
│
├── pipeline/
├── shared/
├── utils/
├── workers/
└── app.js
```

bootstrap → Express initialization and route registration
cache → Caching layer mechanisms
configs → Centralized configuration
constants → Application-wide constants
middlewares → Express middleware functions
modules → Feature-based modules
pipeline → AI processing pipeline stages
shared → Shared types and errors
utils → Shared helper functions
workers → Background job processors
app.js → Main Express application entry point

---

# Processing Flow

```text
CSV Upload
     │
     ▼
Upload Module
     │
     ▼
CSV Parser
     │
     ▼
Normalizer
     │
     ▼
Record Filter
     │
     ▼
Batch Builder
     │
     ▼
Prompt Builder
     │
     ▼
Google Gemini
     │
     ▼
CRM Validator
     │
     ▼
Response Builder
     │
     ▼
Structured JSON Response
```

- **Upload & Parse:** Receives the CSV file, securely stores it temporarily, and parses its contents.
- **Normalize & Filter:** Standardizes parsed data and removes invalid or empty records.
- **Batch & Prompt:** Groups records into optimal batch sizes and constructs precise prompts for AI processing.
- **AI Processing:** Interacts with Google Gemini to intelligently map diverse fields to standard CRM formats.
- **Validate & Respond:** Validates the AI-generated JSON against expected CRM schemas and constructs a structured API response.

---

# API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | /health | Health check |
| POST | /upload | Upload CSV |
| POST | /csv/parse | Parse uploaded CSV |
| POST | /pipeline/import | Execute AI pipeline |

---

# Environment Variables

| Variable | Description |
|----------|-------------|
| PORT | Server port |
| GEMINI_API_KEY | Google Gemini API key |
| NODE_ENV | Runtime environment |
| LOG_LEVEL | Logger level |
| MAX_BATCH_SIZE | AI batch size |
| MAX_UPLOAD_SIZE | Maximum upload file size |
| GEMINI_TIMEOUT | Gemini API timeout |
| GEMINI_MODEL | Gemini model name |

---

# Design Decisions

- Feature-based modules encapsulating distinct domains
- Pure pipeline stages allowing independent testing and modification
- Clear separation between infrastructure and business logic
- Reusable utilities for common tasks
- Easy future scalability for heavier data processing

---

# Assignment Highlights

- Accepts arbitrary CSV structures
- Preserves original headers
- Uses Google Gemini for intelligent field mapping
- Validates CRM records using Zod
- Processes large datasets in batches
- Returns structured CRM JSON

---

# Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

---

# Notes

- Stateless backend
- Google Gemini used for AI extraction
- Modular pipeline architecture
- Ready for deployment
