const env = import.meta.env;

export const DEFAULT_API_URL = "https://ats-backend-algoworks.onrender.com";

const rawUrl = (env.VITE_API_URL || DEFAULT_API_URL).trim();

export const API_ORIGIN = rawUrl.replace(/\/+$/, "").replace(/\/api$/, "");

export const USE_MOCK =
  String(env.VITE_USE_MOCK ?? "false").toLowerCase() === "true";

export const POLL_INTERVAL_MS = USE_MOCK ? 1000 : 2500;
