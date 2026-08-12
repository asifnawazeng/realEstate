import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import api from "../services/api";

function MyProperties() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchMyProperties = async () => {
        try {
            const response = await api.get("/properties/my");

            setProperties(response.data.properties);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to load your properties."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyProperties();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this property?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/properties/${id}`);

            setProperties((current) =>
                current.filter((property) => property._id !== id)
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete property."
            );
        }
    };

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                Loading your properties...
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-7xl">

                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <h1 className="text-4xl font-bold text-gray-900">
                            My Properties
                        </h1>

                        <p className="mt-2 text-gray-600">
                            Manage the properties you have listed.
                        </p>
                    </div>

                    <Link
                        to="/properties/create"
                        className="rounded-lg bg-blue-600 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
                    >
                        + Add Property
                    </Link>

                </div>

                {properties.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">

                        <h2 className="text-2xl font-bold text-gray-900">
                            You haven't listed any properties yet.
                        </h2>

                        <Link
                            to="/properties/create"
                            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
                        >
                            List Your First Property
                        </Link>

                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

                        {properties.map((property) => (
                            <div
                                key={property._id}
                                className="overflow-hidden rounded-2xl bg-white shadow-sm"
                            >

                                <div className="h-48 bg-gray-200">
                                    {property.images?.[0]?.url ? (
                                        <img
                                            src={property.images[0].url}
                                            alt={property.title}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center text-gray-500">
                                            No Image
                                        </div>
                                    )}
                                </div>

                                <div className="p-5">

                                    <h2 className="text-xl font-bold text-gray-900">
                                        {property.title}
                                    </h2>

                                    <p className="mt-2 text-gray-600">
                                        {property.location}
                                    </p>

                                    <p className="mt-3 font-bold text-blue-600">
                                        PKR {property.price.toLocaleString()}
                                    </p>

                                    <div className="mt-5 flex gap-2">

                                        <Link
                                            to={`/properties/${property._id}`}
                                            className="flex-1 rounded-lg bg-gray-100 px-3 py-2 text-center text-sm font-semibold hover:bg-gray-200"
                                        >
                                            View
                                        </Link>

                                        <Link
                                            to={`/properties/${property._id}/edit`}
                                            className="flex-1 rounded-lg bg-blue-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-blue-700"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() =>
                                                handleDelete(property._id)
                                            }
                                            className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </div>
        </main>
    );
}

export default MyProperties;