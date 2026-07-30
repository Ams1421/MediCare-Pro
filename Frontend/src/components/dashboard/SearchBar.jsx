import { FiSearch } from "react-icons/fi";

export default function SearchBar() {
  return (
    <div className="relative w-80">
      <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

      <input
        type="text"
        placeholder="Search patients, doctors..."
        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </div>
  );
}