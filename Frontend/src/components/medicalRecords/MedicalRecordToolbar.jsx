import {
  FiPlus,
  FiSearch,
} from "react-icons/fi";

export default function MedicalRecordToolbar({
  onAdd,
  search,
  setSearch,
}) {
  return (
    <div className="mt-6 mb-6 flex flex-col gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      {/* SEARCH */}
      <div className="relative w-full sm:max-w-md">
        <FiSearch
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />

        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search medical records..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-50"
        />
      </div>

      {/* ADD */}
      <button
        type="button"
        onClick={onAdd}
        className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:from-blue-700 hover:to-indigo-700"
      >
        <FiPlus size={18} />

        Add Medical Record
      </button>
    </div>
  );
}