import SearchBar from "../common/SearchBar";
import Select from "../common/Select";
import Button from "../common/Button";
import { Download } from "lucide-react";

export default function ReportsToolbar({
  search,
  setSearch,
  period,
  setPeriod,
}) {
  return (
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        <SearchBar
          placeholder="Search reports..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="w-full md:w-56">
          <Select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            options={[
              "All",
              "Today",
              "Last 7 Days",
              "Last 30 Days",
              "This Year",
            ]}
          />
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          className="bg-emerald-600 hover:bg-emerald-700"
          onClick={() =>
            alert("CSV export will be available after backend integration.")
          }
        >
          <Download size={18} className="mr-2" />
          Export CSV
        </Button>

        <Button
          className="bg-red-600 hover:bg-red-700"
          onClick={() =>
            alert("PDF export will be available after backend integration.")
          }
        >
          <Download size={18} className="mr-2" />
          Export PDF
        </Button>
      </div>
    </div>
  );
}
