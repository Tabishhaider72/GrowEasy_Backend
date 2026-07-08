export const CrmFields = {
  firstName: "string (optional)",
  lastName: "string (optional)",
  email: "string (required, valid email address)",
  mobile: "string (required, valid phone number)",
  company: "string (optional)",
  jobTitle: "string (optional)",
  status: "string (must exactly match one of the ALLOWED CRM STATUSES)",
  source: "string (must exactly match one of the ALLOWED DATA SOURCES)",
  date: "string (optional, valid date string)",
  notes: "string (optional)"
};
