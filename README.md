# Cold Outreach Pipeline

## Flow

1. Search company decision makers using Prospeo Search API
2. Enrich person details using Prospeo Enrich API
3. Extract verified email and LinkedIn URL
4. Send outreach email using Brevo SMTP API

## Technologies

- Node.js
- Axios
- Prospeo API
- Brevo API
- dotenv

## Run

npm install

Create .env

PROSPEO_API_KEY=your_key
BREVO_API_KEY=your_key

npm start