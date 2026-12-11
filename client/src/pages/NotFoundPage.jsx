import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="flex min-h-96 flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
        Error 404
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        The page you are looking for doesn&apos;t exist.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}

export default NotFoundPage;
