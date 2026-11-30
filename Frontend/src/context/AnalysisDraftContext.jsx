import { createContext, useCallback, useMemo, useState } from "react";
import { api } from "../services";
import { getErrorMessage } from "../lib/errors";

export const AnalysisDraftContext = createContext(null);

const titleFromText = (text = "") => {
  const first = text
    .split(/\r?\n/)
    .map((l) => l.replace(/^[\s•*#-]+/, "").trim())
    .find(Boolean);
  if (!first) return "";
  const head = first.split(/\s[—–|]\s|\s-\s/)[0].trim();
  return head.length <= 80 ? head : "";
};

const titleFromFile = (file) =>
  file
    ? file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[_-]+/g, " ")
        .replace(/\b(jd|job description)\b/gi, "")
        .trim()
    : "";

export function AnalysisDraftProvider({ children }) {
  const [jdTitle, setJdTitle] = useState("");
  const [jdText, setJdText] = useState("");
  const [jdFile, setJdFile] = useState(null);
  const [resumes, setResumes] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const jdReady = jdText.trim().length > 0 || !!jdFile;
  const isReady = jdReady && resumes.length > 0;

  const clearDraft = useCallback(() => {
    setJdTitle("");
    setJdText("");
    setJdFile(null);
    setResumes([]);
    setSubmitError("");
  }, []);

  const submit = useCallback(
    async ({ provider, sectionWeights } = {}) => {
      setSubmitting(true);
      setSubmitError("");
      try {
        const title =
          jdTitle.trim() || titleFromText(jdText) || titleFromFile(jdFile);
        const data = await api.createAnalysis({
          jdTitle: title,
          jdText,
          jdFile,
          resumes,
          provider,
          sectionWeights,
        });
        clearDraft();
        return data.job_id;
      } catch (err) {
        setSubmitError(getErrorMessage(err, "Could not start the analysis"));
        throw err;
      } finally {
        setSubmitting(false);
      }
    },
    [jdTitle, jdText, jdFile, resumes, clearDraft],
  );

  const value = useMemo(
    () => ({
      jdTitle,
      setJdTitle,
      jdText,
      setJdText,
      jdFile,
      setJdFile,
      resumes,
      setResumes,
      jdReady,
      isReady,
      submitting,
      submitError,
      setSubmitError,
      clearDraft,
      submit,
    }),
    [
      jdTitle,
      jdText,
      jdFile,
      resumes,
      jdReady,
      isReady,
      submitting,
      submitError,
      clearDraft,
      submit,
    ],
  );

  return (
    <AnalysisDraftContext.Provider value={value}>
      {children}
    </AnalysisDraftContext.Provider>
  );
}
