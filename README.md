# FSR Backend

Express REST API for the Formula Student Ruhuna website.
Uses a tiny file-based JSON store at `data/db.json` — no database to install.

## Run

```bash
cp .env.example .env
npm install
npm run dev      # http://localhost:4000
```

The DB file is auto-seeded with team, projects, gallery, sponsors, and news on first boot.

## API documentation (Swagger)

With the server running, open:

- Swagger UI:  http://localhost:4000/api/docs
- OpenAPI 3.0: http://localhost:4000/api/docs.json

The `Authorize` button in Swagger UI lets you paste your `ADMIN_TOKEN` to try the
protected `/api/admin/*` endpoints.

## Admin endpoints

Send `Authorization: Bearer <ADMIN_TOKEN>` (from `.env`) to access:

- `GET /api/admin/inquiries`   — sponsor inquiries
- `GET /api/admin/applications` — recruitment applications
- `GET /api/admin/messages`     — contact form messages
