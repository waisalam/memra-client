# @memra-client/client

Persistent memory for AI agents. Give your LLM apps long-term memory — save conversations, retrieve semantically relevant context, and manage memory across sessions.

## Installation

```bash
npm install @memra-client/client
```

## Quick Start

```typescript
import MemoryClient from '@memra-client/client'

const client = new MemoryClient({
  apiKey: 'mk_live_...',
  baseUrl: 'https://memra.dev/api' // optional, this is the default
})
```

## Usage

### Save a Conversation Turn
After every AI response, save the exchange to memory:
```typescript
await client.save(
  'user_123',           // userId
  'What is TypeScript?', // user message
  'TypeScript is...',    // AI reply
  { agentId: 'my-bot' } // optional
)
```

### Get Relevant Context
Before sending a prompt to your LLM, fetch semantically relevant past memories:
```typescript
const { context, count, latencyMs } = await client.getContext(
  'user_123',
  'TypeScript questions', // search query
  { limit: 5 }           // optional, default is 5
)

// context is an array of Memory objects
context.forEach(memory => {
  console.log(memory.content)    // the message content
  console.log(memory.role)       // 'user' or 'assistant'
  console.log(memory.similarity) // how relevant it is (0-1)
  console.log(memory.createdAt)  // when it was saved
})
```

### Get Full Conversation History
Retrieve the full chronological history for a user:
```typescript
const { history, count } = await client.getHistory(
  'user_123',
  { limit: 20 } // optional, default is 20
)
```

### Forget / Delete Memory
Wipe all memory for a user:
```typescript
const { success, deleted } = await client.forget(
  'user_123',
  { agentId: 'my-bot' } // optional
)
```

---

## API Reference

### `new MemoryClient(options)`

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| `apiKey` | `string` | ✅ | Your Memra API key |
| `baseUrl` | `string` | ❌ | API base URL (default: `https://memra.dev/api`) |

---

### `client.save(userId, userMessage, aiReply, options?)`
Saves a conversation turn (user message + AI reply) to memory.

| Parameter | Type | Description |
|-----------|------|-------------|
| `userId` | `string` | Unique identifier for the user |
| `userMessage` | `string` | The message sent by the user |
| `aiReply` | `string` | The AI's response |
| `options.agentId` | `string` | Agent identifier (default: `"default"`) |

Returns `{ success: boolean, saved: number }`

---

### `client.getContext(userId, query, options?)`
Retrieves semantically relevant memories based on a query. Use this to inject past context into your LLM prompt.

| Parameter | Type | Description |
|-----------|------|-------------|
| `userId` | `string` | Unique identifier for the user |
| `query` | `string` | Search query to find relevant memories |
| `options.agentId` | `string` | Agent identifier (default: `"default"`) |
| `options.limit` | `number` | Max memories to return (default: `5`) |

Returns `{ context: Memory[], count: number, latencyMs: number }`

---

### `client.getHistory(userId, options?)`
Retrieves full chronological conversation history for a user.

| Parameter | Type | Description |
|-----------|------|-------------|
| `userId` | `string` | Unique identifier for the user |
| `options.agentId` | `string` | Agent identifier (default: `"default"`) |
| `options.limit` | `number` | Max messages to return (default: `20`) |

Returns `{ history: Memory[], count: number }`

---

### `client.forget(userId, options?)`
Deletes all stored memory for a user.

| Parameter | Type | Description |
|-----------|------|-------------|
| `userId` | `string` | Unique identifier for the user |
| `options.agentId` | `string` | Agent identifier (default: `"default"`) |

Returns `{ success: boolean, deleted: number }`

---

## Memory Object

Every memory returned has this shape:

```typescript
{
  id: string         // unique memory ID
  content: string    // the message content
  role: string       // 'user' or 'assistant'
  createdAt: string  // ISO timestamp
  similarity?: number // relevance score (only in getContext)
}
```

---

## Full Example — LLM with Memory

```typescript
import MemoryClient from '@memra-client/client'

const memory = new MemoryClient({ apiKey: 'mk_live_...' })
const userId = 'user_123'
const userMessage = 'Tell me about black holes'

// Step 1 — get relevant past context before calling your LLM
const { context } = await memory.getContext(userId, userMessage)

// Step 2 — build prompt with memory injected
const prompt = `
  Past context:
  ${context.map(m => `${m.role}: ${m.content}`).join('\n')}
  
  User: ${userMessage}
`

// Step 3 — call your LLM (any provider)
const aiReply = await yourLLM.complete(prompt)

// Step 4 — save the exchange to memory
await memory.save(userId, userMessage, aiReply)
```

---

## License

MIT © [Memra](https://memra.dev)