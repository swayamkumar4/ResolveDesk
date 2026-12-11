import MainLayout from "./layouts/MainLayout.jsx";

function App() {
  return (
    <MainLayout>
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage your IT incidents.
          </p>
        </div>
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h3 className="text-lg font-semibold text-slate-900">
            Welcome to ResolveDesk
          </h3>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Dashboard content will be added next.
          </p>
        </section>
      </div>
    </MainLayout>
  );
}

export default App;
