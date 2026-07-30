import { Plus } from "lucide-react";

import Button from "../common/Button";
import SearchBar from "../common/SearchBar";

export default function PatientToolbar({
  search,
  setSearch,
  onAdd,
}) {
  return (
    <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="w-full md:max-w-md">
        <SearchBar
          placeholder="Search patients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Button onClick={onAdd}>
        <Plus size={18} className="mr-2" />
        Add Patient
      </Button>
    </div>
  );
}