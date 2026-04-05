# SalesBrain Engine

A multi-tenant AI sales engine that enables businesses to deploy personalised AI sales assistants powered by configurable "brain" files.

## Features

- **Multi-tenant** – each business gets its own AI brain loaded from a JSON config
- **Conversational AI** – context-aware chat with session memory per user
- **Intent detection** – greeting, purchase, product search, pricing, inquiry
- **Order / cart management** – add, remove, update items; checkout flow
- **OpenAI integration** – uses GPT-3.5-turbo when `OPENAI_API_KEY` is set; falls back to mock responses for dev/testing
- **REST API** – simple `/api/chat` and `/api/health` endpoints

## Project Structure

```
/
├── src/
│   ├── index.js              # Express app entry point
│   ├── gateway/router.js     # API routes
│   ├── orchestrator/index.js # Request orchestration
│   ├── brain/brainLoader.js  # Brain config loader & cache
│   ├── ai/aiEngine.js        # AI processing & mock responses
│   ├── orders/orderEngine.js # Cart & order management
│   ├── memory/memoryEngine.js# Per-user session memory
│   └── models/               # Schema definitions
├── brains/
│   ├── demo_store.json       # GreenLeaf Health Store brain
│   └── tech_shop.json        # TechZone Electronics brain
└── tests/
    ├── brainLoader.test.js
    ├── orderEngine.test.js
    └── chatFlow.test.js
```

## Getting Started

```bash
npm install
npm start        # production
npm run dev      # with nodemon
npm test         # run tests
```

### Environment Variables

Create a `.env` file in the project root:

```
PORT=3000
OPENAI_API_KEY=sk-...   # optional – mock responses used if absent
```

## API Reference

### `GET /api/health`
Returns service status.

```json
{ "status": "ok", "timestamp": "2024-01-01T00:00:00.000Z" }
```

### `POST /api/chat`
Send a chat message.

**Request body:**
```json
{
  "business_id": "demo_store",
  "user_id": "user123",
  "message": "Hello, I'm looking for chia seeds"
}
```

**Response:**
```json
{
  "response": "Hello! Welcome to GreenLeaf Health Store...",
  "intent": "greeting",
  "entities": {},
  "cart": { "user_id": "user123", "items": [], "total": 0, "status": "active" }
}
```

## Brain Configuration

Create a JSON file in `brains/<business_id>.json` with these required fields:

| Field                  | Description                              |
|------------------------|------------------------------------------|
| `identity`             | Role, personality, and tone              |
| `business_context`     | Industry, product type, sales goal       |
| `knowledge_scope`      | What the AI can and cannot answer        |
| `intent_map`           | List of supported intents                |
| `response_rules`       | Array of behavioural rules               |
| `sales_strategy`       | Approach, upsell/cross-sell settings     |
| `conversation_patterns`| Greeting, clarification, closing phrases |

## Running Tests

```bash
npm test
```

16 tests across brain loading, order engine, and end-to-end chat flow.

use agents to manage your customer inquiries
