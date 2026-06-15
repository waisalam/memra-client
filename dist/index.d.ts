export interface MemoryClientOptions {
    apiKey: string;
    baseUrl?: string;
}
export interface Memory {
    id: string;
    content: string;
    role: string;
    createdAt: string;
    similarity?: number;
}
export interface ContextResponse {
    context: Memory[];
    count: number;
    latencyMs: number;
}
export interface HistoryResponse {
    history: Memory[];
    count: number;
}
export interface SaveResponse {
    success: boolean;
    saved: number;
}
export interface ForgetResponse {
    success: boolean;
    deleted: number;
}
export interface SaveOptions {
    agentId?: string;
}
export interface ContextOptions {
    agentId?: string;
    limit?: number;
}
export interface HistoryOptions {
    agentId?: string;
    limit?: number;
}
export interface ForgetOptions {
    agentId?: string;
}
export declare class MemoryClient {
    private apiKey;
    private baseUrl;
    constructor(options: MemoryClientOptions);
    private get headers();
    save(userId: string, userMessage: string, aiReply: string, options?: SaveOptions): Promise<SaveResponse>;
    getContext(userId: string, query: string, options?: ContextOptions): Promise<ContextResponse>;
    getHistory(userId: string, options?: HistoryOptions): Promise<HistoryResponse>;
    forget(userId: string, options?: ForgetOptions): Promise<ForgetResponse>;
}
export default MemoryClient;
//# sourceMappingURL=index.d.ts.map