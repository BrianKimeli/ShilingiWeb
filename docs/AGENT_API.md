# Connecting AI Agents to The Shilingi Times

This guide shows how to connect either the built-in LangGraph.js pipeline or an external Python/TypeScript LangGraph agent to Payload CMS.

All AI-generated articles follow three automatic rules:
1. **Draft-only guard:** Users with role `ai-agent` are forced to `_status: "draft"` and `editorialStatus: "ai_draft"`. Humans always review before publishing.
2. **Human punctuation:** Any em dashes are automatically replaced on save in `title`, `description`, and `content`.
3. **Word count and read time:** `wordCount` and `readTimeMinutes` (220 wpm) are computed automatically. Publishing requires at least **600 words**.

---

## Option A: Trigger the Built-In LangGraph Pipeline

Set `GEMINI_API_KEY` (or `AI_API_KEY` + optional `AI_BASE_URL`) and `AI_DRAFT_SECRET` in `.env.local` (and Vercel).

```bash
curl -X POST https://your-domain/api/ai/draft \
  -H "Authorization: Bearer $AI_DRAFT_SECRET" \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "How Kenyan Treasury Bills compare to Money Market Funds",
    "category": "Markets",
    "angle": "Plain guide for first-time salaried savers",
    "writerSlug": "steve-sumbi",
    "saveToPayload": true
  }'
```

Response:

```json
{
  "success": true,
  "articleId": "6",
  "slug": "how-kenyan-treasury-bills-compare-to-money-market-funds",
  "title": "Treasury Bills vs Money Market Funds: Where Should Your Cash Sit?",
  "editorialScore": 8,
  "revisionCount": 1,
  "editorFeedback": "...",
  "adminUrl": "/admin/collections/articles/6"
}
```

### CLI Trigger

```bash
npm run ai:draft -- --topic "How Kenyan Treasury Bills compare to MMFs" --category Markets --dry-run
```

---

## Option B: Connect an External LangGraph Agent (Python or TS)

1. Open **Payload Admin** (`/admin`) under **Platform > Users**.
2. Create a dedicated user (for example `agent@shilingitimes.local`) with role **`ai-agent`**.
3. Check **Enable API Key**, save, and copy the generated API key into your agent's environment as `PAYLOAD_AGENT_API_KEY`.
4. Have your external agent POST reviewed Markdown drafts to `/api/articles`:

```python
import os
import requests

resp = requests.post(
    f"{os.environ['CMS_URL']}/api/articles",
    headers={
        "Authorization": f"users API-Key {os.environ['PAYLOAD_AGENT_API_KEY']}",
        "Content-Type": "application/json",
    },
    json={
        "title": "Why Side Hustle Cashflow Breaks Most Personal Budgets",
        "description": "Irregular income needs a different saving rhythm than a monthly salary.",
        "category": "Money",
        "content": "## Start With Your Floor\n\n...",  # Target 900 to 1,200 words, no em dashes
        "subTags": [{"tag": "cashflow"}, {"tag": "freelancing"}],
        "aiMetadata": {
            "generatedByAI": True,
            "model": "gemini-2.5-flash",
            "promptTopic": "Budgeting on irregular side hustle income",
            "editorialScore": 8,
            "editorFeedback": "Clear structure and grounded Kenyan examples.",
        },
    },
    timeout=30,
)
resp.raise_for_status()
print(resp.json()["doc"]["id"])
```

The backend automatically stores this as an `ai_draft` ready for human review under **Editorial > Articles**.
