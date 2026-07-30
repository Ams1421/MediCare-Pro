import { Plus } from "lucide-react";

import Button from "../common/Button";
import SearchBar from "../common/SearchBar";
import Select from "../common/Select";

export default function PharmacyToolbar({
  onAdd,
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
}) {
  return (
    <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-4 md:flex-row">
        {/* Search */}
        <SearchBar
          placeholder="Search medicines..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category Filter */}
        <div className="w-full md:w-56">
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              "All",
              "Pain Relief",
              "Antibiotic",
              "Supplement",
              "Vitamin",
              "Injection",
              "Syrup",
            ]}
          />
        </div>

        {/* Stock Status Filter */}
        <div className="w-full md:w-56">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              "All",
              "In Stock",
              "Low Stock",
              "Out of Stock",
            ]}
          />
        </div>
      </div>

      {/* Add Medicine */}
      <Button onClick={onAdd}>
        <Plus size={18} className="mr-2" />
        Add Medicine
      </Button>
    </div>
  );
}