import { useMemo, useState } from "react";
import products from "./data/products";

import SearchBar from "./components/SearchBar";
import FilterSidebar from "./components/FilterSidebar";
import SortDropdown from "./components/SortDropdown";
import ProductCard from "./components/ProductCard";
import MobileFilter from "./components/MobileFilter";

export default function App() {
  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    price: 500,
    sort: "default",
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "All",
      price: 500,
      sort: "default",
    });
  };

  const filteredProducts = useMemo(() => {
    let items = products.filter((product) => {
      const searchMatch = product.name
        .toLowerCase()
        .includes(filters.search.toLowerCase());

      const categoryMatch =
        filters.category === "All"
          ? true
          : product.category === filters.category;

      const priceMatch = product.price <= filters.price;

      return searchMatch && categoryMatch && priceMatch;
    });

    switch (filters.sort) {
      case "low":
        items.sort((a, b) => a.price - b.price);
        break;

      case "high":
        items.sort((a, b) => b.price - a.price);
        break;

      case "name":
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;

      default:
        break;
    }

    return items;
  }, [filters]);

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <h1 className="text-3xl font-bold">Product Store</h1>

          <div className="hidden w-96 lg:block">
            <SearchBar
              value={filters.search}
              onChange={(value) =>
                setFilters({ ...filters, search: value })
              }
            />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Mobile Search */}
        <div className="mb-4 lg:hidden">
          <SearchBar
            value={filters.search}
            onChange={(value) =>
              setFilters({ ...filters, search: value })
            }
          />
        </div>

        {/* Mobile Filter */}
        <MobileFilter
          open={mobileOpen}
          setOpen={setMobileOpen}
        >
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            clearFilters={clearFilters}
          />
        </MobileFilter>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-6">
              <FilterSidebar
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
              />
            </div>
          </aside>

          {/* Products */}
          <main className="lg:col-span-3">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-gray-600">
                {filteredProducts.length} Products Found
              </p>

              <SortDropdown
                value={filters.sort}
                onChange={(value) =>
                  setFilters({ ...filters, sort: value })
                }
              />
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl bg-white p-12 text-center shadow">
                <h2 className="text-2xl font-bold">
                  No Products Found
                </h2>

                <p className="mt-2 text-gray-500">
                  Try changing your filters.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-6 rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}