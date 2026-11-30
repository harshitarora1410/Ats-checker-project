import { request } from "./request";

export const httpApi = {
  login: (email, password) =>
    request("/auth/login", {
      method: "POST",
      body: { email, password },
      auth: false,
    }),

  signup: ({ name, email, password, role }) =>
    request("/auth/signup", {
      method: "POST",
      body: { name, email, password, ...(role ? { role } : {}) },
      auth: false,
    }),

  logout: () =>
    request("/auth/logout", { method: "POST", auth: false }).catch(() => null),

  me: () => request("/auth/me"),

  listUsers: () => request("/auth/users"),

  createAnalysis: ({
    jdTitle,
    jdText,
    jdFile,
    resumes,
    sectionWeights,
    provider,
    model,
  }) => {
    const form = new FormData();
    if (jdTitle?.trim()) form.append("jd_title", jdTitle.trim());
    if (jdText?.trim()) form.append("jd_text", jdText.trim());
    if (jdFile) form.append("jd_file", jdFile);
    if (sectionWeights)
      form.append("section_weights", JSON.stringify(sectionWeights));
    if (provider) form.append("provider", provider);
    if (model) form.append("model", model);
    resumes.forEach((file) => form.append("resumes", file));
    return request("/analyses", { method: "POST", body: form });
  },

  getAnalysis: (jobId) => request(`/analyses/${encodeURIComponent(jobId)}`),

  getResume: (jobId, resumeId) =>
    request(
      `/analyses/${encodeURIComponent(jobId)}/resumes/${encodeURIComponent(resumeId)}`,
    ),

  listAnalyses: ({ page = 1, pageSize = 8, search, days, model } = {}) =>
    request("/analyses", {
      query: { page, page_size: pageSize, search, days, model },
    }),

  health: () => request("/health", { auth: false }),

  warm: () => request("/warm", { auth: false }),
};
