import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import { api } from "./services";
import { USE_MOCK } from "./config";

export default function App() {
  useEffect(() => {
    if (!USE_MOCK) api.warm().catch(() => {});
  }, []);
  return <AppRoutes />;
}
