import { Plus } from "lucide-react";

import Button from "../common/Button";
import SearchBar from "../common/SearchBar";

export default function DoctorToolbar({
  onAdd,
  search,
  setSearch,
}) {
  return (
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

      <SearchBar
        placeholder="Search doctors..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Button onClick={onAdd}>
        <Plus size={18} className="mr-2" />
        Add Doctor
      </Button>

    </div>
  );
}