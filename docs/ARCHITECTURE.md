# 🏗️ Architecture

```

                User

                  │

          HTML / CSS / JS

                  │

          Fetch API Requests

                  │

          Express REST API

                  │

        ┌─────────┴──────────┐
        │                    │
   Upload Service      PDF Services
        │                    │
        │         ┌──────────┼──────────┐
        │         │          │          │
      Multer   pdf-lib    Sharp   LibreOffice

                  │

          Temporary Storage

                  │

         Processed Documents

                  │

          Download Response

```

---

## Frontend

Responsibilities

- Display UI
- Upload files
- Validate inputs
- Call backend APIs
- Show processing state
- Download finished files

---

## Backend

Responsibilities

- Receive uploaded files
- Validate files
- Process documents
- Return processed output
- Delete temporary files

---

## API Routes

```
POST /merge
POST /split
POST /rotate
POST /delete-pages
POST /extract-images
POST /watermark
POST /compress
POST /pdf-to-word
POST /word-to-pdf
```

---

## Folder Structure

```
backend/

routes/
controllers/
services/
middleware/
utils/
uploads/
output/
```

---

## Processing Flow

```
User Uploads File

↓

Validation

↓

Temporary Storage

↓

Processing Service

↓

Output File

↓

Download

↓

Cleanup
```

---

## Error Handling

- Invalid file type
- Empty upload
- Corrupted PDF
- File size exceeded
- Processing failure

---

## Security

- File type validation
- Size limits
- Temporary file cleanup
- Random file names
- Rate limiting