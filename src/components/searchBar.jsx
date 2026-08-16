import { Search, X } from "lucide-react";
import { useState } from "react";

export default function SearchBar({ search, setSearch }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex justify-center">
      <div className="flex justify-start mt-5">
        {!open ? (
          <button
            onClick={() => setOpen(true)}
            className="p-2 rounded-full hover:bg-neutral-200"
          >
            <Search className="w-5 h-5 text-amber-800/60 " />
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <input
              autoFocus
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="border border-amber-800/60 rounded-xl px-4 py-2 w-72"
            />

            <button
              onClick={() => {
                setOpen(false);
                setSearch("");
              }}
            >
              <X className="w-5 h-5 text-amber-900" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
