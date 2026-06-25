export default function FilterSidebar({
  filters,
  setFilters,
  clearFilters,
}) {
  return (
    <div className="space-y-6 rounded-2xl bg-white p-6 shadow">

      <div>
        <label className="mb-2 block font-semibold">
          Category
        </label>

        <select
          value={filters.category}
          onChange={(e) =>
            setFilters({
              ...filters,
              category: e.target.value,
            })
          }
          className="w-full rounded-lg border p-3"
        >
          <option value="All">All</option>
          <option value="Shoes">Shoes</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block font-semibold">
          Maximum Price
        </label>

        <input
          type="range"
          min="0"
          max="500"
          value={filters.price}
          onChange={(e) =>
            setFilters({
              ...filters,
              price: Number(e.target.value),
            })
          }
          className="w-full"
        />

        <p className="mt-2 font-semibold">
          ${filters.price}
        </p>
      </div>

      <button
        onClick={clearFilters}
        className="w-full rounded-xl bg-red-500 py-3 font-semibold text-white hover:bg-red-600"
      >
        Clear Filters
      </button>

    </div>
  );
}