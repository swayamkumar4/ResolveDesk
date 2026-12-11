import { useParams } from "react-router-dom";

function EditIncidentPage() {
  const { id } = useParams();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Edit Incident
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Incident ID: <span className="font-medium text-slate-700">{id}</span>
        </p>
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h3 className="text-lg font-semibold text-slate-900">
          Editing functionality coming soon
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Incident editing will be added later.
        </p>
      </section>
    </div>
  );
}

export default EditIncidentPage;
