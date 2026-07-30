import { Plus } from "lucide-react";

import Button from "../common/Button";
import SearchBar from "../common/SearchBar";

export default function AppointmentToolbar({
  onAdd,
  search,
  setSearch,
}) {
  return (
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex-1">
        <SearchBar
          placeholder="Search by patient, doctor, reason or status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Button onClick={onAdd}>
        <Plus size={18} className="mr-2" />
        Schedule Appointment
      </Button>
    </div>
  );
}