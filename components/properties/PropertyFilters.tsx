"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoClose } from "react-icons/io5";

export interface FilterState {
  status: string | null;
  suburb: string | null;
  propertyType: string | null;
  bedrooms: string | null;
  buyerType: string | null;
}

interface PropertyFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

export default function PropertyFilters({
  filters,
  onFilterChange,
}: PropertyFiltersProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleFilterChange = (key: keyof FilterState, value: string | null) => {
    const newFilters = {
      ...filters,
      [key]: filters[key] === value ? null : value,
    };
    onFilterChange(newFilters);
  };

  const clearAllFilters = () => {
    onFilterChange({
      status: null,
      suburb: null,
      propertyType: null,
      bedrooms: null,
      buyerType: null,
    });
  };

  const activeFiltersCount = Object.values(filters).filter(
    (value) => value !== null
  ).length;

  const FilterButton = ({
    label,
    value,
    filterKey,
    options,
  }: {
    label: string;
    value: string | null;
    filterKey: keyof FilterState;
    options: string[];
  }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen]);

    return (
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`px-4 py-2 rounded-full border-2 transition-all duration-200 urw-bold text-sm md:text-base ${
            value
              ? "bg-[#ffcb05] border-[#ffcb05] text-black"
              : "bg-white border-gray-300 text-zinc-700 hover:border-[#ffcb05]"
          }`}
        >
          {value || label}
          <span className="ml-2">▼</span>
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 min-w-[200px]"
            >
              <div className="py-2">
                <button
                  onClick={() => {
                    handleFilterChange(filterKey, null);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                    !value ? "bg-gray-50 font-bold" : ""
                  }`}
                >
                  All {label}
                </button>
                {options.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      handleFilterChange(filterKey, option);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 ${
                      value === option ? "bg-[#ffcb05]/20 font-bold" : ""
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <section className="relative bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Filters */}
        <div className="hidden md:flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm md:text-base text-zinc-700 urw-bold">
              Filter by:
            </span>

            {/* Status Filter */}
            <FilterButton
              label="Status"
              value={filters.status}
              filterKey="status"
              options={["Available", "Under Construction", "Coming Soon"]}
            />

            {/* Suburb Filter */}
            <FilterButton
              label="Suburb"
              value={filters.suburb}
              filterKey="suburb"
              options={["Belmont", "Kewdale", "Perth"]}
            />

            {/* Property Type Filter */}
            <FilterButton
              label="Property Type"
              value={filters.propertyType}
              filterKey="propertyType"
              options={["House", "Townhouse"]}
            />

            {/* Bedrooms Filter */}
            <FilterButton
              label="Bedrooms"
              value={filters.bedrooms}
              filterKey="bedrooms"
              options={["2", "3", "4"]}
            />

            {/* Buyer Type Filter */}
            <FilterButton
              label="Buyer Type"
              value={filters.buyerType}
              filterKey="buyerType"
              options={["First‑Home Buyer", "Investor"]}
            />
          </div>

          {/* Clear Filters Button */}
          {activeFiltersCount > 0 && (
            <button
              onClick={clearAllFilters}
              className="text-sm text-zinc-600 hover:text-zinc-900 urw-bold underline flex items-center gap-1"
            >
              Clear all ({activeFiltersCount})
            </button>
          )}
        </div>

        {/* Mobile Filters */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white border-2 border-gray-300 rounded-lg urw-bold text-sm"
          >
            <span>
              Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </span>
            <span>{isMobileMenuOpen ? "▲" : "▼"}</span>
          </button>

          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 space-y-4 bg-white p-4 rounded-lg border border-gray-200"
            >
              {/* Status Filter */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Available", "Under Construction", "Coming Soon"].map(
                    (option) => (
                      <button
                        key={option}
                        onClick={() =>
                          handleFilterChange(
                            "status",
                            filters.status === option ? null : option
                          )
                        }
                        className={`px-3 py-1 rounded-full text-sm border-2 transition-all ${
                          filters.status === option
                            ? "bg-[#ffcb05] border-[#ffcb05] text-black"
                            : "bg-white border-gray-300 text-zinc-700"
                        }`}
                      >
                        {option}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Suburb Filter */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Suburb
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Belmont", "Kewdale", "Perth"].map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        handleFilterChange(
                          "suburb",
                          filters.suburb === option ? null : option
                        )
                      }
                      className={`px-3 py-1 rounded-full text-sm border-2 transition-all ${
                        filters.suburb === option
                          ? "bg-[#ffcb05] border-[#ffcb05] text-black"
                          : "bg-white border-gray-300 text-zinc-700"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Type Filter */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Property Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {["House", "Townhouse"].map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        handleFilterChange(
                          "propertyType",
                          filters.propertyType === option ? null : option
                        )
                      }
                      className={`px-3 py-1 rounded-full text-sm border-2 transition-all ${
                        filters.propertyType === option
                          ? "bg-[#ffcb05] border-[#ffcb05] text-black"
                          : "bg-white border-gray-300 text-zinc-700"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bedrooms Filter */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Bedrooms
                </label>
                <div className="flex flex-wrap gap-2">
                  {["2", "3", "4"].map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        handleFilterChange(
                          "bedrooms",
                          filters.bedrooms === option ? null : option
                        )
                      }
                      className={`px-3 py-1 rounded-full text-sm border-2 transition-all ${
                        filters.bedrooms === option
                          ? "bg-[#ffcb05] border-[#ffcb05] text-black"
                          : "bg-white border-gray-300 text-zinc-700"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Buyer Type Filter */}
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-2 urw-bold">
                  Buyer Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {["First‑Home Buyer", "Investor"].map((option) => (
                    <button
                      key={option}
                      onClick={() =>
                        handleFilterChange(
                          "buyerType",
                          filters.buyerType === option ? null : option
                        )
                      }
                      className={`px-3 py-1 rounded-full text-sm border-2 transition-all ${
                        filters.buyerType === option
                          ? "bg-[#ffcb05] border-[#ffcb05] text-black"
                          : "bg-white border-gray-300 text-zinc-700"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clear Filters Button - Mobile */}
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="w-full mt-4 px-4 py-2 bg-gray-200 text-zinc-700 rounded-lg hover:bg-gray-300 transition-colors urw-bold text-sm"
                >
                  Clear All Filters
                </button>
              )}
            </motion.div>
          )}
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-sm text-zinc-600 urw-bold">Active:</span>
            {Object.entries(filters).map(([key, value]) => {
              if (!value) return null;
              return (
                <span
                  key={key}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-[#ffcb05] text-black rounded-full text-sm urw-bold"
                >
                  {value}
                  <button
                    onClick={() => handleFilterChange(key as keyof FilterState, null)}
                    className="hover:bg-black/10 rounded-full p-0.5"
                  >
                    <IoClose className="w-4 h-4" />
                  </button>
                </span>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
