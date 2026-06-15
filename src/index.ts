export interface MemoryClientOptions {
  apiKey: string
  baseUrl?: string
}

export interface Memory {
  id: string
  content: string
  role: string
  createdAt: string
  similarity?: number
}

export interface ContextResponse {
  context: Memory[]
  count: number
  latencyMs: number
}

export interface HistoryResponse {
  history: Memory[]
  count: number
}

export interface SaveResponse {
  success: boolean
  saved: number
}

export interface ForgetResponse {
  success: boolean
  deleted: number
}

export interface SaveOptions {
  agentId?: string
}

export interface ContextOptions {
  agentId?: string
  limit?: number
}

export interface HistoryOptions {
  agentId?: string
  limit?: number
}

export interface ForgetOptions {
  agentId?: string
}

export class MemoryClient {
  private apiKey: string
  private baseUrl: string

  constructor(options: MemoryClientOptions) {
    this.apiKey = options.apiKey
    this.baseUrl = options.baseUrl ?? 'https://memra.dev/api'
  }

  private get headers(): HeadersInit {
    return {
      'Content-Type': 'application/json',
      'x-api-key': this.apiKey,
    }
  }

  async save(
    userId: string,
    userMessage: string,
    aiReply: string,
    options?: SaveOptions
  ): Promise<SaveResponse> {
    const res = await fetch(`${this.baseUrl}/memory/save`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify({
        userId,
        agentId: options?.agentId ?? 'default',
        userMessage,
        aiReply,
      }),
    })
    if (!res.ok) throw new Error(`Memra save failed: ${res.status}`)
    return res.json()
  }

  async getContext(
    userId: string,
    query: string,
    options?: ContextOptions
  ): Promise<ContextResponse> {
    const start = Date.now()
    const params = new URLSearchParams({
      userId,
      query,
      agentId: options?.agentId ?? 'default',
      limit: String(options?.limit ?? 5),
    })
    const res = await fetch(`${this.baseUrl}/memory/context?${params}`, {
      headers: this.headers,
    })
    if (!res.ok) throw new Error(`Memra getContext failed: ${res.status}`)
    const data = await res.json()
    return { ...data, latencyMs: Date.now() - start }
  }

  async getHistory(
    userId: string,
    options?: HistoryOptions
  ): Promise<HistoryResponse> {
    const params = new URLSearchParams({
      userId,
      agentId: options?.agentId ?? 'default',
      limit: String(options?.limit ?? 20),
    })
    const res = await fetch(`${this.baseUrl}/memory/history?${params}`, {
      headers: this.headers,
    })
    if (!res.ok) throw new Error(`Memra getHistory failed: ${res.status}`)
    return res.json()
  }

  async forget(userId: string, options?: ForgetOptions): Promise<ForgetResponse> {
    const res = await fetch(`${this.baseUrl}/memory/forget`, {
      method: 'DELETE',
      headers: this.headers,
      body: JSON.stringify({ userId, agentId: options?.agentId }),
    })
    if (!res.ok) throw new Error(`Memra forget failed: ${res.status}`)
    return res.json()
  }
}

export default MemoryClient
