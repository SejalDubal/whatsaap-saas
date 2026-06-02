# WhatsApp SaaS Backend

A lightweight WhatsApp SaaS backend that receives Meta WhatsApp webhook messages, generates AI replies, stores conversation history in Supabase, and can fetch product data from Google Sheets.

## Features

- Webhook receiver for incoming WhatsApp messages
- AI response generation via OpenAI / Claude
- Conversation memory stored in Supabase
- Google Sheets product lookup support
- Admin REST API for client configuration

## Setup

1. Copy `.env.example` to `.env`
2. Install dependencies: `npm install`
3. Start the app: `npm start`

## Endpoints

- `GET /webhooks/whatsapp` - WhatsApp webhook verification
- `POST /webhooks/whatsapp` - Incoming WhatsApp messages
- `GET /admin/clients` - List client configs
- `POST /admin/clients` - Create a client
- `PUT /admin/clients/:id` - Update a client
- `DELETE /admin/clients/:id` - Remove a client

## Supabase Schema

See `supabase/schema.sql` for database tables.
