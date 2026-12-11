import { useRef, useState } from "react";
import {
  DEFAULT_INCIDENT_FORM_VALUES,
  INCIDENT_CATEGORIES,
  INCIDENT_PRIORITIES,
  INCIDENT_STATUSES,
} from "../../constants/incident.constants.js";
import { validateIncident } from "../../utils/incident.validation.js";

function IncidentForm({
  initialValues = DEFAULT_INCIDENT_FORM_VALUES,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Create Incident",
  loadingLabel = "Creating Incident…",
  showStatus = false,
  onCancel,
}) {
  const [values, setValues] = useState(() => ({
    ...DEFAULT_INCIDENT_FORM_VALUES,
    ...initialValues,
  }));
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const submissionInProgress = useRef(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (hasSubmitted || errors[name]) {
      const nextErrors = validateIncident(nextValues, { includeStatus: showStatus });
      setErrors((currentErrors) => ({
        ...currentErrors,
        [name]: nextErrors[name],
      }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting || submissionInProgress.current) return;
    setHasSubmitted(true);

    const validationErrors = validateIncident(values, { includeStatus: showStatus });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    submissionInProgress.current = true;
    try {
      await onSubmit(values);
    } finally {
      submissionInProgress.current = false;
    }
  };

  const titleErrorId = errors.title ? "incident-title-error" : undefined;
  const descriptionErrorId = errors.description
    ? "incident-description-error"
    : undefined;
  const categoryErrorId = errors.category
    ? "incident-category-error"
    : undefined;
  const priorityErrorId = errors.priority
    ? "incident-priority-error"
    : undefined;
  const statusErrorId = errors.status ? "incident-status-error" : undefined;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <section aria-labelledby="incident-details-heading">
        <div className="mb-5">
          <h3
            id="incident-details-heading"
            className="text-lg font-semibold text-slate-900"
          >
            Incident Details
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Provide the information needed to understand and prioritize this issue.
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <label
              htmlFor="incident-title"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Incident Title <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              id="incident-title"
              name="title"
              type="text"
              value={values.title}
              onChange={handleChange}
              disabled={isSubmitting}
              maxLength={100}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.title)}
              aria-describedby={titleErrorId}
              placeholder="Briefly summarize the issue"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                errors.title ? "border-red-300" : "border-slate-300"
              }`}
            />
            <div className="mt-1.5 flex items-start justify-between gap-3">
              {errors.title ? (
                <p id="incident-title-error" className="text-sm text-red-600">
                  {errors.title}
                </p>
              ) : (
                <span />
              )}
              <span className="shrink-0 text-xs text-slate-500" aria-live="polite">
                {values.title.length}/100
              </span>
            </div>
          </div>

          <div>
            <label
              htmlFor="incident-description"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Description <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <textarea
              id="incident-description"
              name="description"
              value={values.description}
              onChange={handleChange}
              disabled={isSubmitting}
              maxLength={1000}
              rows={5}
              required
              aria-required="true"
              aria-invalid={Boolean(errors.description)}
              aria-describedby={descriptionErrorId}
              placeholder="Describe what happened, when it started, and any relevant details"
              className={`w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                errors.description ? "border-red-300" : "border-slate-300"
              }`}
            />
            <div className="mt-1.5 flex items-start justify-between gap-3">
              {errors.description ? (
                <p
                  id="incident-description-error"
                  className="text-sm text-red-600"
                >
                  {errors.description}
                </p>
              ) : (
                <span />
              )}
              <span className="shrink-0 text-xs text-slate-500" aria-live="polite">
                {values.description.length}/1000
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="incident-category"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Category <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                id="incident-category"
                name="category"
                value={values.category}
                onChange={handleChange}
                disabled={isSubmitting}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.category)}
                aria-describedby={categoryErrorId}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                  errors.category ? "border-red-300" : "border-slate-300"
                }`}
              >
                <option value="">Select a category</option>
                {INCIDENT_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p id="incident-category-error" className="mt-1.5 text-sm text-red-600">
                  {errors.category}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="incident-priority"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Priority <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                id="incident-priority"
                name="priority"
                value={values.priority}
                onChange={handleChange}
                disabled={isSubmitting}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.priority)}
                aria-describedby={priorityErrorId}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${
                  errors.priority ? "border-red-300" : "border-slate-300"
                }`}
              >
                {INCIDENT_PRIORITIES.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}
              </select>
              {errors.priority && (
                <p id="incident-priority-error" className="mt-1.5 text-sm text-red-600">
                  {errors.priority}
                </p>
              )}
            </div>
          </div>

          {showStatus && (
            <div>
              <label
                htmlFor="incident-status"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Status <span className="text-red-600" aria-hidden="true">*</span>
              </label>
              <select
                id="incident-status"
                name="status"
                value={values.status ?? ""}
                onChange={handleChange}
                disabled={isSubmitting}
                required
                aria-required="true"
                aria-invalid={Boolean(errors.status)}
                aria-describedby={statusErrorId}
                className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:cursor-not-allowed disabled:bg-slate-50 ${
                  errors.status ? "border-red-300" : "border-slate-300"
                }`}
              >
                <option value="">Select a status</option>
                {INCIDENT_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {errors.status && (
                <p id="incident-status-error" className="mt-1.5 text-sm text-red-600">
                  {errors.status}
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting && (
            <span
              className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              aria-hidden="true"
            />
          )}
          {isSubmitting ? loadingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default IncidentForm;
