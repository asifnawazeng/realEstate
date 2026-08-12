import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import api from "../services/api";

function AdminProperties() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [ownerFilter, setOwnerFilter] = useState("all");

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                setLoading(true);

                const response = await api.get(
                    "/admin/properties"
                );

                setProperties(
                    response.data.properties || []
                );
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Unable to load properties."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    const handleDelete = async (propertyId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this property? This action cannot be undone."
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeletingId(propertyId);

            await api.delete(
                `/admin/properties/${propertyId}`
            );

            setProperties((previous) =>
                previous.filter(
                    (property) =>
                        property._id !== propertyId
                )
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to delete property."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // Get unique owners
    const owners = useMemo(() => {
        const ownerMap = new Map();

        properties.forEach((property) => {
            if (property.owner?._id) {
                ownerMap.set(
                    property.owner._id,
                    property.owner
                );
            }
        });

        return Array.from(ownerMap.values());
    }, [properties]);

    // Filter properties
    const filteredProperties = useMemo(() => {
        const search = searchTerm
            .toLowerCase()
            .trim();

        return properties.filter((property) => {
            const matchesSearch =
                !search ||
                property.title
                    ?.toLowerCase()
                    .includes(search) ||
                property.location
                    ?.toLowerCase()
                    .includes(search) ||
                property.owner?.name
                    ?.toLowerCase()
                    .includes(search) ||
                property.owner?.email
                    ?.toLowerCase()
                    .includes(search);

            const matchesOwner =
                ownerFilter === "all" ||
                property.owner?._id === ownerFilter;

            return matchesSearch && matchesOwner;
        });
    }, [properties, searchTerm, ownerFilter]);

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-gray-600">
                    Loading properties...
                </p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/admin-dashboard"
                        className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                        ← Back to Dashboard
                    </Link>

                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900">
                                Property Management
                            </h1>

                            <p className="mt-2 text-gray-600">
                                View and manage all properties
                                on the platform.
                            </p>
                        </div>

                        <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
                            <p className="text-sm text-gray-500">
                                Total Properties
                            </p>

                            <p className="text-2xl font-bold text-gray-900">
                                {properties.length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                {properties.length > 0 && (
                    <div className="mb-8 rounded-2xl bg-white p-5 shadow-sm">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    Find Properties
                                </h2>

                                <p className="text-sm text-gray-500">
                                    Search by property or owner.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 sm:flex-row">

                                {/* Search */}
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Search property or owner..."
                                    className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 outline-none focus:border-blue-500 sm:w-80"
                                />

                                {/* Owner Filter */}
                                <select
                                    value={ownerFilter}
                                    onChange={(e) =>
                                        setOwnerFilter(
                                            e.target.value
                                        )
                                    }
                                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 outline-none focus:border-blue-500"
                                >
                                    <option value="all">
                                        All Owners
                                    </option>

                                    {owners.map((owner) => (
                                        <option
                                            key={owner._id}
                                            value={owner._id}
                                        >
                                            {owner.name}
                                        </option>
                                    ))}
                                </select>

                            </div>
                        </div>

                        <p className="mt-4 text-sm text-gray-500">
                            Showing{" "}
                            <span className="font-semibold text-gray-700">
                                {filteredProperties.length}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold text-gray-700">
                                {properties.length}
                            </span>{" "}
                            properties
                        </p>
                    </div>
                )}

                {/* Empty / No Search Results */}
                {filteredProperties.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900">
                            {properties.length === 0
                                ? "No properties found"
                                : "No matching properties"}
                        </h2>

                        <p className="mt-2 text-gray-600">
                            {properties.length === 0
                                ? "There are currently no properties on the platform."
                                : "Try changing your search or owner filter."}
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

                        {filteredProperties.map((property) => {
                            const imageUrl =
                                property.images?.[0]?.url;

                            return (
                                <div
                                    key={property._id}
                                    className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                >

                                    {/* Image */}
                                    <div className="h-52 bg-gray-200">
                                        {imageUrl ? (
                                            <img
                                                src={imageUrl}
                                                alt={
                                                    property.title
                                                }
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-gray-500">
                                                No Image
                                            </div>
                                        )}
                                    </div>

                                    {/* Content */}
                                    <div className="p-5">

                                        <div className="flex items-start justify-between gap-3">

                                            <h2 className="text-xl font-bold text-gray-900">
                                                {property.title}
                                            </h2>

                                            {property.type && (
                                                <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-600">
                                                    {property.type}
                                                </span>
                                            )}

                                        </div>

                                        <p className="mt-2 text-sm text-gray-500">
                                            📍{" "}
                                            {property.location ||
                                                "Unknown location"}
                                        </p>

                                        <p className="mt-3 text-lg font-bold text-blue-600">
                                            PKR{" "}
                                            {property.price?.toLocaleString() ||
                                                "N/A"}
                                        </p>

                                        {/* Owner */}
                                        <div className="mt-4 rounded-xl bg-gray-50 p-4">

                                            <p className="text-xs font-semibold uppercase text-gray-500">
                                                Owner / Agent
                                            </p>

                                            <p className="mt-1 font-semibold text-gray-900">
                                                {property.owner?.name ||
                                                    "Unknown"}
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {property.owner?.email ||
                                                    "No email"}
                                            </p>

                                            <span className="mt-2 inline-block rounded-full bg-purple-50 px-2 py-1 text-xs font-semibold capitalize text-purple-600">
                                                {property.owner?.role ||
                                                    "Unknown"}
                                            </span>

                                        </div>

                                        {/* Actions */}
                                        <div className="mt-5 flex gap-3">

                                            <Link
                                                to={`/properties/${property._id}`}
                                                className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white transition hover:bg-blue-700"
                                            >
                                                View
                                            </Link>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(
                                                        property._id
                                                    )
                                                }
                                                disabled={
                                                    deletingId ===
                                                    property._id
                                                }
                                                className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {deletingId ===
                                                    property._id
                                                    ? "Deleting..."
                                                    : "Delete"}
                                            </button>

                                        </div>

                                    </div>
                                </div>
                            );
                        })}

                    </div>
                )}

            </div>
        </main>
    );
}

export default AdminProperties;