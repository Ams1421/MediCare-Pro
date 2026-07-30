export default function Pagination({
  total = 0,
  page = 1,
  pageSize = 10,
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-xl bg-white p-4 shadow-sm md:flex-row">
      <p className="text-sm text-slate-500">
        Showing page {page} of {totalPages} ({total} records)
      </p>

      <div className="flex gap-2">
        <button className="rounded-lg border px-4 py-2 transition hover:bg-slate-100">
          Previous
        </button>

        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
          {page}
        </button>

        <button className="rounded-lg border px-4 py-2 transition hover:bg-slate-100">
          Next
        </button>
      </div>
    </div>
  );
}