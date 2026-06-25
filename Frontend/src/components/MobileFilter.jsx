import { Filter } from "lucide-react";

export default function MobileFilter({
  open,
  setOpen,
  children,
}) {
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mb-4 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-white lg:hidden"
      >
        <Filter size={18} />
        Filters
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40">

          <div className="absolute right-0 top-0 h-full w-80 overflow-auto bg-white p-5">

            <button
              onClick={() => setOpen(false)}
              className="mb-4 rounded bg-gray-200 px-3 py-2"
            >
              Close
            </button>

            {children}

          </div>

        </div>
      )}
    </>
  );
}