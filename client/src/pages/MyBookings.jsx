import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import api from "../services/api";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cancellingId, setCancellingId] = useState(null);

    const fetchBookings = async () => {
        try {
            const response = await api.get("/bookings/my");

            setBookings(response.data.bookings || []);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to load your bookings."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this booking request?"
        );

        if (!confirmed) {
            return;
        }

        setCancellingId(bookingId);

        try {
            await api.put(`/bookings/${bookingId}/cancel`);

            // Remove cancelled booking from the page
            setBookings((previous) =>
                previous.filter(
                    (booking) => booking._id !== bookingId
                )
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to cancel booking."
            );
        } finally {
            setCancellingId(null);
        }
    };
    const getStatusClasses = (status) => {
        switch (status) {
            case "confirmed":
                return "bg-green-50 text-green-600";

            case "rejected":
                return "bg-red-50 text-red-600";

            case "cancelled":
                return "bg-gray-100 text-gray-600";

            default:
                return "bg-yellow-50 text-yellow-600";
        }
    };

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <p className="text-gray-600">
                    Loading bookings...
                </p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">
                        My Bookings
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Manage your property booking requests.
                    </p>
                </div>

                {/* Empty State */}
                {bookings.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">

                        <h2 className="text-2xl font-bold text-gray-900">
                            No bookings yet.
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Find a property and send a booking request.
                        </p>

                        <Link
                            to="/properties"
                            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Browse Properties
                        </Link>

                    </div>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-2">

                        {bookings.map((booking) => {
                            const property = booking.property;

                            return (
                                <div
                                    key={booking._id}
                                    className="overflow-hidden rounded-2xl bg-white shadow-sm"
                                >

                                    {/* Property Image */}
                                    <div className="h-56 bg-gray-200">
                                        {property?.images?.[0]?.url ? (
                                            <img
                                                src={
                                                    property.images[0].url
                                                }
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
                                    <div className="p-6">

                                        <div className="flex items-center justify-between gap-4">

                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${getStatusClasses(
                                                    booking.status
                                                )}`}
                                            >
                                                {booking.status}
                                            </span>

                                            <span className="text-sm text-gray-500">
                                                {property?.type}
                                            </span>

                                        </div>

                                        <h2 className="mt-4 text-2xl font-bold text-gray-900">
                                            {property?.title ||
                                                "Property"}
                                        </h2>

                                        <p className="mt-2 text-gray-600">
                                            📍 {property?.location}
                                        </p>

                                        <p className="mt-3 text-lg font-bold text-blue-600">
                                            PKR{" "}
                                            {property?.price?.toLocaleString()}
                                        </p>

                                        <div className="mt-5 grid gap-3 rounded-xl bg-gray-50 p-4 sm:grid-cols-2">

                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    Requested Date
                                                </p>

                                                <p className="mt-1 font-semibold text-gray-900">
                                                    {new Date(
                                                        booking.date
                                                    ).toLocaleDateString()}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-sm text-gray-500">
                                                    People
                                                </p>

                                                <p className="mt-1 font-semibold text-gray-900">
                                                    {booking.guests}
                                                </p>
                                            </div>

                                        </div>

                                        {booking.message && (
                                            <div className="mt-4">
                                                <p className="text-sm text-gray-500">
                                                    Your Message
                                                </p>

                                                <p className="mt-1 text-gray-700">
                                                    {booking.message}
                                                </p>
                                            </div>
                                        )}

                                        <div className="mt-6 flex gap-3">

                                            <Link
                                                to={`/properties/${property?._id}`}
                                                className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white hover:bg-blue-700"
                                            >
                                                View Property
                                            </Link>

                                            {booking.status ===
                                                "pending" && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleCancel(
                                                                booking._id
                                                            )
                                                        }
                                                        disabled={
                                                            cancellingId ===
                                                            booking._id
                                                        }
                                                        className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                                    >
                                                        {cancellingId ===
                                                            booking._id
                                                            ? "Cancelling..."
                                                            : "Cancel"}
                                                    </button>
                                                )}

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

export default MyBookings;