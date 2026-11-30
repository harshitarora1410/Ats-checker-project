import { USE_MOCK } from "../config";
import { httpApi } from "./httpApi";
import { mockApi } from "./mockApi";

export const api = USE_MOCK ? mockApi : httpApi;

export { AUTH_EXPIRED_EVENT } from "./request";
export { tokenStorage } from "./tokenStorage";
