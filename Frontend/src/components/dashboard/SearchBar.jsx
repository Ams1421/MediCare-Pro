import { FiSearch } from "react-icons/fi";

export default function SearchBar() {
  return (
    <div className="relative w-full max-w-md">
      <FiSearch
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        placeholder="Search patients, doctors..."
        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-200 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
      />
    </div>
  );
}