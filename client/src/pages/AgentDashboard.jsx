import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function AgentDashboard() {
    const { user } = useAuth();

    const [properties, setProperties] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);

                // Get agent properties
                const propertiesResponse =
                    await api.get("/properties/my");

                const myProperties =
                    propertiesResponse.data.properties || [];

                setProperties(myProperties);

                // Get bookings for each property
                const bookingResponses = await Promise.all(
                    myProperties.map((property) =>
                        api.get(
                            `/bookings/property/${property._id}`
                        )
                    )
                );

                const allBookings = bookingResponses.flatMap(
                    (response) =>
                        response.data.bookings || []
                );

                // Sort newest bookings first
                allBookings.sort(
                    (a, b) =>
                        new Date(b.createdAt) -
                        new Date(a.createdAt)
                );

                setBookings(allBookings);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Unable to load dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    // Confirm booking
    const handleConfirm = async (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to confirm this booking?"
        );

        if (!confirmed) {
            return;
        }

        setActionLoading(bookingId);

        try {
            await api.put(
                `/bookings/${bookingId}/confirm`
            );

            setBookings((previous) =>
                previous.map((booking) =>
                    booking._id === bookingId
                        ? {
                            ...booking,
                            status: "confirmed",
                        }
                        : booking
                )
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to confirm booking."
            );
        } finally {
            setActionLoading(null);
        }
    };

    // Reject booking
    const handleReject = async (bookingId) => {
        const confirmed = window.confirm(
            "Are you sure you want to reject this booking?"
        );

        if (!confirmed) {
            return;
        }

        setActionLoading(bookingId);

        try {
            await api.put(
                `/bookings/${bookingId}/reject`
            );

            setBookings((previous) =>
                previous.map((booking) =>
                    booking._id === bookingId
                        ? {
                            ...booking,
                            status: "rejected",
                        }
                        : booking
                )
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to reject booking."
            );
        } finally {
            setActionLoading(null);
        }
    };

    // Statistics
    const pendingBookings = bookings.filter(
        (booking) => booking.status === "pending"
    );

    const confirmedBookings = bookings.filter(
        (booking) => booking.status === "confirmed"
    );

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
            <main className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-gray-600">
                    Loading dashboard...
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
                        Agent Dashboard
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Welcome back, {user?.name}. Manage your
                        properties and booking requests.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Properties */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            My Properties
                        </p>

                        <p className="mt-2 text-3xl font-bold text-gray-900">
                            {properties.length}
                        </p>

                        <Link
                            to="/my-properties"
                            className="mt-4 inline-block text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                            View Properties →
                        </Link>
                    </div>

                    {/* Pending */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Pending Requests
                        </p>

                        <p className="mt-2 text-3xl font-bold text-yellow-600">
                            {pendingBookings.length}
                        </p>

                        <p className="mt-4 text-sm text-gray-500">
                            Waiting for your response
                        </p>
                    </div>

                    {/* Confirmed */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Confirmed Bookings
                        </p>

                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {confirmedBookings.length}
                        </p>

                        <p className="mt-4 text-sm text-gray-500">
                            Successfully confirmed
                        </p>
                    </div>

                    {/* Total */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Total Requests
                        </p>

                        <p className="mt-2 text-3xl font-bold text-blue-600">
                            {bookings.length}
                        </p>

                        <p className="mt-4 text-sm text-gray-500">
                            All booking requests
                        </p>
                    </div>

                </div>

                {/* Quick Actions */}
                <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

                    <h2 className="text-xl font-bold text-gray-900">
                        Quick Actions
                    </h2>

                    <div className="mt-5 flex flex-wrap gap-3">

                        <Link
                            to="/properties/create"
                            className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            + Add Property
                        </Link>

                        <Link
                            to="/my-properties"
                            className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            Manage Properties
                        </Link>

                        <Link
                            to="/agent-bookings"
                            className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                        >
                            View All Bookings
                        </Link>

                    </div>
                </div>

                {/* Recent Booking Requests */}
                <div className="mt-8">

                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Recent Booking Requests
                        </h2>

                        <p className="mt-1 text-gray-500">
                            Requests from users for your properties.
                        </p>
                    </div>

                    {bookings.length === 0 ? (
                        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                            <h3 className="text-xl font-bold text-gray-900">
                                No booking requests yet.
                            </h3>

                            <p className="mt-2 text-gray-600">
                                Booking requests for your properties
                                will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">

                            {bookings.slice(0, 5).map((booking) => (
                                <div
                                    key={booking._id}
                                    className="rounded-2xl bg-white p-5 shadow-sm"
                                >

                                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                                        {/* Booking information */}
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">
                                                {booking.property?.title ||
                                                    "Property"}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                📍{" "}
                                                {booking.property?.location}
                                            </p>

                                            <p className="mt-2 text-sm text-gray-600">
                                                Requested by:{" "}
                                                <span className="font-semibold">
                                                    {booking.user?.name ||
                                                        "User"}
                                                </span>
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {booking.user?.email}
                                            </p>
                                        </div>

                                        {/* Status + Date */}
                                        <div className="flex flex-col items-start gap-2 md:items-end">

                                            <span
                                                className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${getStatusClasses(
                                                    booking.status
                                                )}`}
                                            >
                                                {booking.status}
                                            </span>

                                            <p className="text-sm text-gray-500">
                                                {new Date(
                                                    booking.date
                                                ).toLocaleDateString()}
                                            </p>

                                        </div>

                                    </div>

                                    {/* Actions */}
                                    {booking.status === "pending" && (
                                        <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4">

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleConfirm(
                                                        booking._id
                                                    )
                                                }
                                                disabled={
                                                    actionLoading ===
                                                    booking._id
                                                }
                                                className="rounded-lg bg-green-600 px-5 py-2 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {actionLoading ===
                                                    booking._id
                                                    ? "Processing..."
                                                    : "Confirm"}
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleReject(
                                                        booking._id
                                                    )
                                                }
                                                disabled={
                                                    actionLoading ===
                                                    booking._id
                                                }
                                                className="rounded-lg bg-red-50 px-5 py-2 font-semibold text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {actionLoading ===
                                                    booking._id
                                                    ? "Processing..."
                                                    : "Reject"}
                                            </button>

                                        </div>
                                    )}

                                </div>
                            ))}

                        </div>
                    )}

                </div>

            </div>
        </main>
    );
}

export default AgentDashboard;