import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";

function Properties() {
    const [searchParams, setSearchParams] = useSearchParams();

    const [properties, setProperties] = useState([]);

    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalProperties: 0,
    });

    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({
        location: searchParams.get("location") || "",
        type: searchParams.get("type") || "",
        purpose: searchParams.get("purpose") || "",
        minPrice: searchParams.get("minPrice") || "",
        maxPrice: searchParams.get("maxPrice") || "",
        bedrooms: searchParams.get("bedrooms") || "",
        sort: searchParams.get("sort") || "newest",
    });

    // Fetch properties
    const fetchProperties = async (params = searchParams) => {
        try {
            setLoading(true);

            const query = params.toString();

            const response = await api.get(
                `/properties${query ? `?${query}` : ""}`
            );

            setProperties(response.data.properties || []);
            setPagination(
                response.data.pagination || {
                    currentPage: 1,
                    totalPages: 1,
                    totalProperties: 0,
                }
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load properties."
            );
        } finally {
            setLoading(false);
        }
    };

    // Reload when URL search parameters change
    useEffect(() => {
        fetchProperties();
    }, [searchParams]);

    // Handle filter changes
    const handleChange = (e) => {
        setFilters((current) => ({
            ...current,
            [e.target.name]: e.target.value,
        }));
    };

    // Search
    const handleSearch = (e) => {
        e.preventDefault();

        const params = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
            if (value) {
                params.set(key, value);
            }
        });

        // Always start from page 1 after a new search
        params.set("page", "1");

        setSearchParams(params);
    };

    // Clear filters
    const clearFilters = () => {
        setFilters({
            location: "",
            type: "",
            purpose: "",
            minPrice: "",
            maxPrice: "",
            bedrooms: "",
            sort: "newest",
        });

        setSearchParams({});
    };

    // Previous page
    const handlePreviousPage = () => {
        if (!pagination.hasPreviousPage) return;

        const params = new URLSearchParams(searchParams);

        params.set(
            "page",
            String(pagination.currentPage - 1)
        );

        setSearchParams(params);
    };

    // Next page
    const handleNextPage = () => {
        if (!pagination.hasNextPage) return;

        const params = new URLSearchParams(searchParams);

        params.set(
            "page",
            String(pagination.currentPage + 1)
        );

        setSearchParams(params);
    };

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-10">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">
                        Find Your Property
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Search properties that match your needs.
                    </p>
                </div>

                {/* Search & Filters */}
                <form
                    onSubmit={handleSearch}
                    className="mb-10 rounded-2xl bg-white p-6 shadow-sm"
                >
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

                        {/* Sort */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Sort By
                            </label>

                            <select
                                name="sort"
                                value={filters.sort}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                            >
                                <option value="newest">
                                    Newest
                                </option>

                                <option value="oldest">
                                    Oldest
                                </option>

                                <option value="price-low">
                                    Price: Low to High
                                </option>

                                <option value="price-high">
                                    Price: High to Low
                                </option>
                            </select>
                        </div>

                        {/* Location */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={filters.location}
                                onChange={handleChange}
                                placeholder="Islamabad"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Property Type */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Property Type
                            </label>

                            <select
                                name="type"
                                value={filters.type}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                            >
                                <option value="">
                                    All Types
                                </option>

                                <option value="House">
                                    House
                                </option>

                                <option value="Apartment">
                                    Apartment
                                </option>

                                <option value="Villa">
                                    Villa
                                </option>

                                <option value="Commercial">
                                    Commercial
                                </option>
                            </select>
                        </div>

                        {/* Purpose */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Purpose
                            </label>

                            <select
                                name="purpose"
                                value={filters.purpose}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                            >
                                <option value="">
                                    Sale or Rent
                                </option>

                                <option value="For Sale">
                                    For Sale
                                </option>

                                <option value="For Rent">
                                    For Rent
                                </option>
                            </select>
                        </div>

                        {/* Minimum Price */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Minimum Price
                            </label>

                            <input
                                type="number"
                                name="minPrice"
                                value={filters.minPrice}
                                onChange={handleChange}
                                placeholder="5000000"
                                min="0"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                            />
                        </div>

                        {/* Maximum Price */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Maximum Price
                            </label>

                            <input
                                type="number"
                                name="maxPrice"
                                value={filters.maxPrice}
                                onChange={handleChange}
                                placeholder="20000000"
                                min="0"
                                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                            />
                        </div>

                        {/* Bedrooms */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Minimum Bedrooms
                            </label>

                            <select
                                name="bedrooms"
                                value={filters.bedrooms}
                                onChange={handleChange}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                            >
                                <option value="">
                                    Any
                                </option>

                                <option value="1">
                                    1+
                                </option>

                                <option value="2">
                                    2+
                                </option>

                                <option value="3">
                                    3+
                                </option>

                                <option value="4">
                                    4+
                                </option>

                                <option value="5">
                                    5+
                                </option>
                            </select>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-5 flex flex-wrap gap-3">

                        <button
                            type="submit"
                            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Search Properties
                        </button>

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="rounded-lg bg-gray-100 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-200"
                        >
                            Clear Filters
                        </button>

                    </div>
                </form>

                {/* Results */}
                {loading ? (
                    <div className="py-20 text-center">
                        <p className="text-gray-600">
                            Loading properties...
                        </p>
                    </div>
                ) : properties.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">

                        <h2 className="text-2xl font-bold text-gray-900">
                            No properties found
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Try changing your search filters.
                        </p>

                    </div>
                ) : (
                    <>
                        {/* Results Count */}
                        <div className="mb-5">
                            <p className="text-gray-600">
                                {pagination.totalProperties}{" "}
                                {pagination.totalProperties === 1
                                    ? "property"
                                    : "properties"}{" "}
                                found
                            </p>
                        </div>

                        {/* Property Cards */}
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                            {properties.map((property) => (
                                <PropertyCard
                                    key={property._id}
                                    property={property}
                                />
                            ))}

                        </div>

                        {/* Pagination */}
                        <div className="mt-10 flex items-center justify-center gap-4">

                            <button
                                disabled={!pagination.hasPreviousPage}
                                onClick={handlePreviousPage}
                                className="rounded-lg bg-gray-100 px-5 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                ← Previous
                            </button>

                            <span className="font-medium text-gray-700">
                                Page{" "}
                                {pagination.currentPage}{" "}
                                of{" "}
                                {pagination.totalPages}
                            </span>

                            <button
                                disabled={!pagination.hasNextPage}
                                onClick={handleNextPage}
                                className="rounded-lg bg-gray-100 px-5 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next →
                            </button>

                        </div>
                    </>
                )}

            </div>
        </main>
    );
}

export default Properties;