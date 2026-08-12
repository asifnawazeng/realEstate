import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyFavorites() {
    const {
        favorites,
        favoritesLoading,
        removeFavorite,
    } = useAuth();

    if (favoritesLoading) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <p className="text-gray-600">
                    Loading favorites...
                </p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-7xl">

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">
                        My Favorites
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Properties you have saved.
                    </p>
                </div>

                {favorites.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900">
                            No favorite properties yet.
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Save properties you like and find them here.
                        </p>

                        <Link
                            to="/properties"
                            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Browse Properties
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {favorites.map((property) => (
                            <div
                                key={property._id}
                                className="overflow-hidden rounded-2xl bg-white shadow-sm"
                            >

                                {/* Image */}
                                <div className="h-56 bg-gray-200">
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

                                {/* Details */}
                                <div className="p-5">

                                    <div className="flex items-center justify-between">
                                        <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600">
                                            {property.type}
                                        </span>

                                        <span className="text-sm text-gray-500">
                                            {property.purpose}
                                        </span>
                                    </div>

                                    <h2 className="mt-4 text-xl font-bold text-gray-900">
                                        {property.title}
                                    </h2>

                                    <p className="mt-2 text-gray-600">
                                        📍 {property.location}
                                    </p>

                                    <p className="mt-3 text-xl font-bold text-blue-600">
                                        PKR{" "}
                                        {property.price?.toLocaleString()}
                                    </p>

                                    <div className="mt-4 flex gap-2">

                                        <Link
                                            to={`/properties/${property._id}`}
                                            className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white hover:bg-blue-700"
                                        >
                                            View
                                        </Link>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeFavorite(property._id)
                                            }
                                            className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100"
                                        >
                                            ❤️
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

export default MyFavorites;