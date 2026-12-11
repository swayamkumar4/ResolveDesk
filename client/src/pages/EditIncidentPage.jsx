import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import IncidentForm from "../components/incidents/IncidentForm.jsx";
import {
  getIncidentById,
  updateIncident,
} from "../services/incident.service.js";
import { updateIncidentPayload } from "../utils/incident.validation.js";

const incidentRequests = new Map();

const requestIncident = (id) => {
  if (!incidentRequests.has(id)) {
    const request = getIncidentById(id).finally(() => {
      if (incidentRequests.get(id) === request) {
        incidentRequests.delete(id);
      }
    });
    incidentRequests.set(id, request);
  }
  return incidentRequests.get(id);
};

const isValidIncident = (incident) =>
  incident &&
  typeof incident === "object" &&
  typeof incident._id === "string" &&
  typeof incident.title === "string" &&
  typeof incident.description === "string" &&
  typeof incident.category === "string" &&
  typeof incident.priority === "string" &&
  typeof incident.status === "string";

function EditIncidentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [incident, setIncident] = useState(null);
  const [loadedIncidentId, setLoadedIncidentId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [loadErrorId, setLoadErrorId] = useState(null);
  const [submissionState, setSubmissionState] = useState(null);
  const [submitError, setSubmitError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const mounted = useRef(false);
  const requestGeneration = useRef(0);
  const submissionInProgress = useRef(false);
  const activeSubmission = useRef(null);
  const currentId = useRef(id);
  currentId.current = id;

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      requestGeneration.current += 1;
    };
  }, []);

  useEffect(() => {
    const generation = ++requestGeneration.current;
    let active = true;
    setIncident(null);
    setLoadedIncidentId(null);
    setLoadError("");
    setLoadErrorId(null);
    setSubmitError("");
    setLoading(true);

    const isCurrent = () =>
      active && mounted.current && requestGeneration.current === generation;

    const loadIncident = async () => {
      if (!/^[\da-f]{24}$/i.test(id ?? "")) {
        if (isCurrent()) {
          setLoadError("This incident ID is invalid.");
          setLoadErrorId(id);
          setLoading(false);
        }
        return;
      }

      try {
        const response = await requestIncident(id);
        if (!response?.success || !isValidIncident(response.data)) {
          throw new Error(
            response?.message || "The requested incident could not be found.",
          );
        }

        if (isCurrent()) {
          setIncident(response.data);
          setLoadedIncidentId(id);
          setLoadError("");
        }
      } catch (error) {
        if (isCurrent()) {
          setLoadError(
            error.userMessage ||
              error.message ||
              "Unable to load this incident. Please try again.",
          );
          setLoadErrorId(id);
        }
      } finally {
        if (isCurrent()) setLoading(false);
      }
    };

    loadIncident();
    return () => {
      active = false;
    };
  }, [id, retryCount]);

  const handleUpdateIncident = useCallback(
    async (values) => {
      const generation = requestGeneration.current;
      const existingSubmission = activeSubmission.current;
      if (
        !mounted.current ||
        currentId.current !== id ||
        (submissionInProgress.current &&
          existingSubmission?.id === id &&
          existingSubmission.generation === generation)
      ) {
        return;
      }

      const submission = { id, generation };
      activeSubmission.current = submission;
      submissionInProgress.current = true;
      setSubmissionState(submission);
      setSubmitError("");

      const isCurrent = () =>
        mounted.current &&
        currentId.current === id &&
        requestGeneration.current === generation;

      try {
        const response = await updateIncident(id, updateIncidentPayload(values));
        if (!response?.success || !response.data) {
          throw new Error(response?.message || "Incident could not be updated.");
        }

        if (isCurrent()) {
          toast.success("Incident updated successfully.");
          navigate("/incidents");
        }
      } catch (error) {
        if (isCurrent()) {
          const message =
            error.userMessage ||
            error.message ||
            "Unable to update the incident. Please try again.";
          setSubmitError(message);
          toast.error(message);
        }
      } finally {
        if (activeSubmission.current === submission) {
          activeSubmission.current = null;
          submissionInProgress.current = false;
        }
        setSubmissionState((current) =>
          current === submission ? null : current,
        );
      }
    },
    [id, navigate],
  );

  const handleRetry = () => setRetryCount((count) => count + 1);
  const isIncidentLoaded = incident && loadedIncidentId === id;
  const currentLoadError = loadErrorId === id ? loadError : "";
  const isSubmitting =
    submissionState?.id === id &&
    submissionState.generation === requestGeneration.current;

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Edit Incident
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Update the details and status of an existing incident.
        </p>
      </div>

      {loading || (!isIncidentLoaded && !currentLoadError) ? (
        <div
          className="flex min-h-56 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm text-slate-600"
          aria-live="polite"
        >
          <RefreshCw
            className="mr-3 animate-spin text-blue-600"
            size={18}
            aria-hidden="true"
          />
          Loading incident…
        </div>
      ) : currentLoadError ? (
        <section
          className="rounded-xl border border-red-200 bg-white p-6 shadow-sm sm:p-8"
          role="alert"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 shrink-0 text-red-600"
              size={20}
              aria-hidden="true"
            />
            <div>
              <h3 className="font-semibold text-slate-900">
                Could not load incident
              </h3>
              <p className="mt-1 text-sm text-slate-600">{currentLoadError}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <RefreshCw size={16} aria-hidden="true" />
                  Retry
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/incidents")}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                  Back to Incidents
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : isIncidentLoaded ? (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          {submitError && (
            <div
              className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              {submitError}
            </div>
          )}
          <IncidentForm
            key={id}
            initialValues={{
              title: incident.title,
              description: incident.description,
              category: incident.category,
              priority: incident.priority,
              status: incident.status,
            }}
            onSubmit={handleUpdateIncident}
            isSubmitting={isSubmitting}
            submitLabel="Save Changes"
            loadingLabel="Saving Changes…"
            showStatus
            onCancel={() => navigate("/incidents")}
          />
        </section>
      ) : null}
    </div>
  );
}

export default EditIncidentPage;
