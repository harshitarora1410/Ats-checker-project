import { useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAnalysisDraft } from "./useAnalysisDraft";
import { pathForParams } from "../lib/intent";
import { loadSettings } from "../lib/settingsStore";

export function usePostAuthRedirect() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const draft = useAnalysisDraft();

  return useCallback(
    async (user) => {
      if (params.get("intent") !== "score") {
        navigate(pathForParams(params), { replace: true });
        return;
      }

      if (!draft.isReady) {
        navigate("/", {
          replace: true,
          state: {
            notice:
              "Please add the job description and resumes again, then click Score Resumes.",
          },
        });
        return;
      }

      const { provider, weights } = loadSettings(user?.id);
      try {
        const jobId = await draft.submit({ provider, sectionWeights: weights });
        navigate(`/analyze/${jobId}/progress`, { replace: true });
      } catch {
        navigate("/", { replace: true });
      }
    },
    [params, navigate, draft],
  );
}
