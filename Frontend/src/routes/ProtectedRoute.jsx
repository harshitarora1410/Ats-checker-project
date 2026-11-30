import { Navigate, Outlet, useLocation } from "react-router-dom";
import { PageSpinner } from "../components/ui/Spinner";
import { useAuth } from "../hooks/useAuth";
import { loginUrlForPath } from "../lib/intent";

export default function ProtectedRoute() {
  const { isAuthenticated, loading, sessionExpired } = useAuth();
  const location = useLocation();

  if (loading) return <PageSpinner label="Checking your session…" />;

  if (!isAuthenticated) {
    return (
      <Navigate
        to={loginUrlForPath(location.pathname, location.search, sessionExpired)}
        replace
      />
    );
  }

  return <Outlet />;
}
