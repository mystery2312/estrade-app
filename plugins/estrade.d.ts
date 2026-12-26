// Estrade plugin API, version 1. Put this file next to main.js and start main.js with:
/// <reference path="estrade.d.ts" />
type EstradeText = string | { en?: string; fr?: string; nl?: string; de?: string; es?: string; it?: string };
interface EstradeResponse<T = any> { ok: boolean; status: number; headers: Record<string, string>; data: T }
/** source: Steam, Epic, GOG, Xbox, EA, Ubisoft, Battle.net, Amazon, PC, or the emulator's name. More may be added. */
interface EstradeGame { id: string; name: string; source: string; console: string | null; onTv: boolean }
interface EstradeCoverRequest { name: string; console: string | null; file: string; steam: string | null }
interface EstradeLibraryGame { id: string; name: string; console: string; file: string; size?: number }
type EstradeAddress = string | { url: string; headers?: Record<string, string> };
declare const estrade: {
  readonly info: { api: 1; version: string; id: string; lang: 'fr' | 'en' | 'nl' | 'de' | 'es' | 'it' };
  settings(): Promise<Record<string, any>>;
  storage: { get(key: string): Promise<any>; set(key: string, value: any): Promise<true> };
  fetch(url: string, options?: { method?: 'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'; headers?: Record<string, string>; body?: string | Uint8Array; type?: 'text' | 'json' | 'bytes' }): Promise<EstradeResponse>;
  notify(text: string): Promise<true>;
  action(id: string, label: EstradeText, run: () => string | void | Promise<string | void>): Promise<true>;
  /** Permission "games" */
  games: { list(): Promise<EstradeGame[]> };
  /** Permission "covers" */
  covers: { provide(find: (game: EstradeCoverRequest) => EstradeAddress | null | Promise<EstradeAddress | null>): Promise<true> };
  /** Permission "library" */
  library: { provide(library: { list(): Promise<EstradeLibraryGame[]>; download(id: string): Promise<EstradeAddress> }): Promise<true> };
};
