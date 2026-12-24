import ReportGenerationForm from "@/components/dashboard/reports/ReportGenerationForm";

export default function ReportsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div>
        <p className="text-sm font-medium text-[#204BFE]">Dashboard</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
          Reports
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Generate and download reports about your channel performance and
          videos.
        </p>
      </div>

      <section className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-6">
        <ReportGenerationForm />
      </section>
    </div>
  );
}
