import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import IncidentForm from "../components/incidents/IncidentForm.jsx";
import { createIncident } from "../services/incident.service.js";
import { createIncidentPayload } from "../utils/incident.validation.js";

function CreateIncidentPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const isMounted = useRef(false);
  const submissionInProgress = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  const handleCreateIncident = async (values) => {
    if (submissionInProgress.current || !isMounted.current) return;

    submissionInProgress.current = true;
    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await createIncident(createIncidentPayload(values));
      if (!response?.success || !response.data) {
        throw new Error(response?.message || "Incident could not be created.");
      }

      if (isMounted.current) {
        toast.success("Incident created successfully.");
        navigate("/incidents");
      }
    } catch (error) {
      if (isMounted.current) {
        const message =
          error.userMessage ||
          error.message ||
          "Unable to create the incident. Please try again.";
        setErrorMessage(message);
        toast.error(message);
      }
    } finally {
      submissionInProgress.current = false;
      if (isMounted.current) {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          New Incident
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Report a new IT incident.
        </p>
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        {errorMessage && (
          <div
            className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            role="alert"
          >
            {errorMessage}
          </div>
        )}
        <IncidentForm
          onSubmit={handleCreateIncident}
          isSubmitting={isSubmitting}
          submitLabel="Create Incident"
          onCancel={() => navigate("/incidents")}
        />
      </section>
    </div>
  );
}

export default CreateIncidentPage;
