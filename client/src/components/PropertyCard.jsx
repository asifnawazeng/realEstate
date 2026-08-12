import { Link } from "react-router-dom";

function PropertyCard({ property }) {
    const imageUrl = property.images?.[0]?.url;

    return (
        <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

            {/* Property Image */}
            <div className="h-56 bg-gray-200">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={property.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-gray-500">
                        No Image
                    </div>
                )}
            </div>

            {/* Property Information */}
            <div className="p-5">

                <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600">
                        {property.type}
                    </span>

                    <span className="text-sm text-gray-500">
                        {property.purpose}
                    </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-gray-900">
                    {property.title}
                </h3>

                <p className="mt-2 text-gray-600">
                    📍 {property.location}
                </p>

                <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-blue-600">
                        PKR {property.price?.toLocaleString()}
                    </span>

                    <span className="text-sm text-gray-500">
                        {property.bedrooms} Beds · {property.bathrooms} Baths
                    </span>
                </div>

                <Link
                    to={`/properties/${property._id}`}
                    className="mt-5 block w-full rounded-lg bg-blue-600 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
                >
                    View Property
                </Link>

            </div>
        </div>
    );
}

export default PropertyCard;