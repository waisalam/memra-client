"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MemoryClient = void 0;
class MemoryClient {
    constructor(options) {
        this.apiKey = options.apiKey;
        this.baseUrl = options.baseUrl ?? 'https://memra.dev/api';
    }
    get headers() {
        return {
            'Content-Type': 'application/json',
            'x-api-key': this.apiKey,
        };
    }
    async save(userId, userMessage, aiReply, options) {
        const res = await fetch(`${this.baseUrl}/memory/save`, {
            method: 'POST',
            headers: this.headers,
            body: JSON.stringify({
                userId,
                agentId: options?.agentId ?? 'default',
                userMessage,
                aiReply,
            }),
        });
        if (!res.ok)
            throw new Error(`Memra save failed: ${res.status}`);
        return res.json();
    }
    async getContext(userId, query, options) {
        const start = Date.now();
        const params = new URLSearchParams({
            userId,
            query,
            agentId: options?.agentId ?? 'default',
            limit: String(options?.limit ?? 5),
        });
        const res = await fetch(`${this.baseUrl}/memory/context?${params}`, {
            headers: this.headers,
        });
        if (!res.ok)
            throw new Error(`Memra getContext failed: ${res.status}`);
        const data = await res.json();
        return { ...data, latencyMs: Date.now() - start };
    }
    async getHistory(userId, options) {
        const params = new URLSearchParams({
            userId,
            agentId: options?.agentId ?? 'default',
            limit: String(options?.limit ?? 20),
        });
        const res = await fetch(`${this.baseUrl}/memory/history?${params}`, {
            headers: this.headers,
        });
        if (!res.ok)
            throw new Error(`Memra getHistory failed: ${res.status}`);
        return res.json();
    }
    async forget(userId, options) {
        const res = await fetch(`${this.baseUrl}/memory/forget`, {
            method: 'DELETE',
            headers: this.headers,
            body: JSON.stringify({ userId, agentId: options?.agentId }),
        });
        if (!res.ok)
            throw new Error(`Memra forget failed: ${res.status}`);
        return res.json();
    }
}
exports.MemoryClient = MemoryClient;
exports.default = MemoryClient;
