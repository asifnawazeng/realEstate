import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function PropertyDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const {
        user,
        isFavorite,
        addFavorite,
        removeFavorite,
    } = useAuth();

    // Booking form state
    const [bookingData, setBookingData] = useState({
        date: "",
        guests: 1,
        message: "",
    });

    // Booking state
    const [bookingLoading, setBookingLoading] = useState(false);
    // Property state
    const [property, setProperty] = useState(null);
    const [selectedImage, setSelectedImage] = useState(0);
    const [loading, setLoading] = useState(true);


    const handleDelete = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this property?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/properties/${id}`);

            navigate("/properties");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to delete property."
            );
        }
    };

    const nextImage = () => {
        if (images.length === 0) return;

        setSelectedImage((current) =>
            current === images.length - 1 ? 0 : current + 1
        );
    };

    // Handle previous image
    const previousImage = () => {
        if (images.length === 0) return;

        setSelectedImage((current) =>
            current === 0 ? images.length - 1 : current - 1
        );
    };

    // Handle favorite toggle
    const handleFavorite = async () => {
        if (!user) {
            navigate("/login");
            return;
        }

        if (!property?._id) return;

        if (isFavorite(property._id)) {
            await removeFavorite(property._id);
        } else {
            await addFavorite(property._id);
        }
    };

    // Handle booking form input change
    const handleBookingChange = (event) => {
        const { name, value } = event.target;

        setBookingData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Handle booking form submission
    const handleBookingSubmit = async (event) => {
        event.preventDefault();

        if (!user) {
            toast.error("Please login to request a booking.");
            return;
        }

        setBookingLoading(true);

        try {
            const response = await api.post("/bookings", {
                property: property._id,
                date: bookingData.date,
                guests: Number(bookingData.guests),
                message: bookingData.message,
            });

            toast.success(
                response.data.message ||
                "Booking request submitted successfully."
            );

            setBookingData({
                date: "",
                guests: 1,
                message: "",
            });
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to submit booking request."
            );
        } finally {
            setBookingLoading(false);
        }
    };

    // fetch property
    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await api.get(`/properties/${id}`);

                setProperty(response.data.property);
                setSelectedImage(0);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load property."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);


    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <p className="text-gray-600">
                    Loading property...
                </p>
            </main>
        );
    }


    if (!property) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <p>Property not found.</p>
            </main>
        );
    }

    const images = property.images || [];
    const currentImage = images[selectedImage];


    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-10">
            <div className="mx-auto max-w-6xl">

                {/* Back */}
                <Link
                    to="/properties"
                    className="mb-6 inline-block text-blue-600 hover:text-blue-700"
                >
                    ← Back to Properties
                </Link>

                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

                    {/* Images */}
                    <div className="p-4">

                        {/* Main Image */}
                        <div className="relative h-96 overflow-hidden rounded-2xl bg-gray-200">

                            {currentImage?.url ? (
                                <img
                                    src={currentImage.url}
                                    alt={property.title}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center text-gray-500">
                                    No Image Available
                                </div>
                            )}

                            {images.length > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={previousImage}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-4 py-2 text-2xl text-white hover:bg-black/70"
                                    >
                                        ←
                                    </button>

                                    <button
                                        type="button"
                                        onClick={nextImage}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-4 py-2 text-2xl text-white hover:bg-black/70"
                                    >
                                        →
                                    </button>
                                </>
                            )}

                        </div>

                        {/* Image Gallery */}
                        {images.length > 1 && (
                            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                                {images.map((image, index) => (
                                    <button
                                        type="button"
                                        key={image.public_id || index}
                                        onClick={() =>
                                            setSelectedImage(index)
                                        }
                                        className={`h-24 overflow-hidden rounded-lg border-2 ${selectedImage === index
                                            ? "border-blue-600"
                                            : "border-transparent"
                                            }`}
                                    >
                                        <img
                                            src={image.url}
                                            alt={`${property.title} ${index + 1}`}
                                            className="h-full w-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                    </div>

                    <div className="p-8">

                        {/* Header */}
                        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">

                            <div>
                                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-600">
                                    {property.purpose}
                                </span>

                                <h1 className="mt-4 text-4xl font-bold text-gray-900">
                                    {property.title}
                                </h1>

                                <p className="mt-2 text-lg text-gray-600">
                                    📍 {property.location}
                                </p>
                            </div>

                            <div>
                                <p className="text-3xl font-bold text-blue-600">
                                    PKR {Number(property.price).toLocaleString()}
                                </p>

                                <p className="mt-1 text-right text-gray-500">
                                    {property.type}
                                </p>

                                <button
                                    type="button"
                                    onClick={handleFavorite}
                                    className={`rounded-lg border px-5 py-3 font-semibold transition ${isFavorite(property._id)
                                        ? "border-red-200 bg-red-50 text-red-600"
                                        : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                                        }`}
                                >
                                    {isFavorite(property._id)
                                        ? "❤️ Remove Favorite"
                                        : "🤍 Add to Favorites"}
                                </button>

                            </div>

                        </div>

                        {/* Owner Actions */}
                        {user && property.owner?._id === user.id && (
                            <div className="mt-6 flex gap-3">

                                <Link
                                    to={`/properties/${property._id}/edit`}
                                    className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                                >
                                    Edit Property
                                </Link>

                                <button
                                    onClick={handleDelete}
                                    className="rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                                >
                                    Delete Property
                                </button>

                            </div>
                        )}

                        {/* Property Stats */}
                        <div className="mt-8 grid grid-cols-2 gap-4 border-y py-6 md:grid-cols-3">

                            <div>
                                <p className="text-sm text-gray-500">
                                    Bedrooms
                                </p>

                                <p className="mt-1 text-xl font-semibold">
                                    {property.bedrooms}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Bathrooms
                                </p>

                                <p className="mt-1 text-xl font-semibold">
                                    {property.bathrooms}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Area
                                </p>

                                <p className="mt-1 text-xl font-semibold">
                                    {property.area} sq ft
                                </p>
                            </div>

                        </div>

                        {/* Description */}
                        <section className="mt-8">
                            <h2 className="text-2xl font-bold text-gray-900">
                                Description
                            </h2>

                            <p className="mt-3 leading-7 text-gray-600">
                                {property.description}
                            </p>
                        </section>

                        {/* Owner */}
                        {property.owner && (
                            <section className="mt-8 rounded-xl bg-gray-50 p-6">

                                <h2 className="text-xl font-bold text-gray-900">
                                    Property Owner
                                </h2>

                                <p className="mt-3 text-gray-700">
                                    <strong>Name:</strong>{" "}
                                    {property.owner.name}
                                </p>

                                <p className="mt-1 text-gray-700">
                                    <strong>Email:</strong>{" "}
                                    {property.owner.email}
                                </p>

                            </section>
                        )}

                    </div>

                    <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Request Booking
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Send a request to the property owner.
                        </p>

                        <form
                            onSubmit={handleBookingSubmit}
                            className="mt-6 space-y-5"
                        >
                            <div>
                                <label
                                    htmlFor="date"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Preferred Date
                                </label>

                                <input
                                    id="date"
                                    name="date"
                                    type="date"
                                    value={bookingData.date}
                                    onChange={handleBookingChange}
                                    min={new Date().toISOString().split("T")[0]}
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="guests"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Number of People
                                </label>

                                <input
                                    id="guests"
                                    name="guests"
                                    type="number"
                                    min="1"
                                    value={bookingData.guests}
                                    onChange={handleBookingChange}
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="message"
                                    className="mb-2 block text-sm font-medium text-gray-700"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    value={bookingData.message}
                                    onChange={handleBookingChange}
                                    rows="4"
                                    placeholder="Write a message to the property owner..."
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={bookingLoading}
                                className="w-full rounded-lg bg-gray-900 px-5 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {bookingLoading
                                    ? "Submitting..."
                                    : "Request Booking"}
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </main>
    );
}

export default PropertyDetails;