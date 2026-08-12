import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import api from "../services/api";

function AgentBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    // Fetch agent bookings
    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setLoading(true);

                const response = await api.get("/bookings/agent");

                setBookings(response.data.bookings || []);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Unable to load bookings."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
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
            const response = await api.put(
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

            toast.success(
                response.data?.message ||
                "Booking confirmed successfully."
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
            const response = await api.put(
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

            toast.success(
                response.data?.message ||
                "Booking rejected successfully."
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

    // Filter bookings
    const filteredBookings = bookings.filter((booking) => {
        const matchesStatus =
            statusFilter === "all" ||
            booking.status === statusFilter;

        const search = searchTerm.toLowerCase().trim();

        const matchesSearch =
            !search ||
            booking.user?.name
                ?.toLowerCase()
                .includes(search) ||
            booking.user?.email
                ?.toLowerCase()
                .includes(search) ||
            booking.property?.title
                ?.toLowerCase()
                .includes(search) ||
            booking.property?.location
                ?.toLowerCase()
                .includes(search);

        return matchesStatus && matchesSearch;
    });

    // Statistics
    const pendingBookings = bookings.filter(
        (booking) => booking.status === "pending"
    );

    const confirmedBookings = bookings.filter(
        (booking) => booking.status === "confirmed"
    );

    const rejectedBookings = bookings.filter(
        (booking) => booking.status === "rejected"
    );

    // Status badge styles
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
                    Loading bookings...
                </p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900">
                                Booking Requests
                            </h1>

                            <p className="mt-2 text-gray-600">
                                Manage booking requests for your properties.
                            </p>
                        </div>

                        <Link
                            to="/agent-dashboard"
                            className="rounded-lg border border-gray-300 px-5 py-2 font-semibold text-gray-700 hover:bg-white"
                        >
                            ← Dashboard
                        </Link>
                    </div>
                </div>

                {/* Statistics */}
                <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Total Bookings
                        </p>

                        <p className="mt-2 text-3xl font-bold text-gray-900">
                            {bookings.length}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Pending
                        </p>

                        <p className="mt-2 text-3xl font-bold text-yellow-600">
                            {pendingBookings.length}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Confirmed
                        </p>

                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {confirmedBookings.length}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Rejected
                        </p>

                        <p className="mt-2 text-3xl font-bold text-red-600">
                            {rejectedBookings.length}
                        </p>
                    </div>

                </div>

                {/* Search and Filter */}
                <div className="mb-8 rounded-2xl bg-white p-5 shadow-sm">
                    <div className="grid gap-4 md:grid-cols-2">

                        {/* Search */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Search
                            </label>

                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                                placeholder="Search guest, email, property..."
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Status Filter */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Status
                            </label>

                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            >
                                <option value="all">
                                    All Bookings
                                </option>

                                <option value="pending">
                                    Pending
                                </option>

                                <option value="confirmed">
                                    Confirmed
                                </option>

                                <option value="rejected">
                                    Rejected
                                </option>

                                <option value="cancelled">
                                    Cancelled
                                </option>
                            </select>
                        </div>

                    </div>
                </div>

                {/* Empty state */}
                {bookings.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900">
                            No booking requests yet.
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Booking requests for your properties
                            will appear here.
                        </p>

                        <Link
                            to="/properties/create"
                            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Add Property
                        </Link>
                    </div>
                ) : filteredBookings.length === 0 ? (
                    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900">
                            No matching bookings
                        </h2>

                        <p className="mt-2 text-gray-600">
                            Try changing your search or status filter.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">

                        {filteredBookings.map((booking) => {
                            const property = booking.property;

                            const imageUrl =
                                property?.images?.[0]?.url;

                            return (
                                <div
                                    key={booking._id}
                                    className="overflow-hidden rounded-2xl bg-white shadow-sm"
                                >
                                    <div className="flex flex-col md:flex-row">

                                        {/* Property Image */}
                                        <div className="h-56 w-full bg-gray-200 md:h-auto md:w-64">
                                            {imageUrl ? (
                                                <img
                                                    src={imageUrl}
                                                    alt={
                                                        property?.title ||
                                                        "Property"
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
                                        <div className="flex-1 p-6">

                                            {/* Top */}
                                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                                                <div>
                                                    <h2 className="text-2xl font-bold text-gray-900">
                                                        {property?.title ||
                                                            "Property"}
                                                    </h2>

                                                    <p className="mt-1 text-gray-500">
                                                        📍{" "}
                                                        {property?.location ||
                                                            "Location unavailable"}
                                                    </p>
                                                </div>

                                                <span
                                                    className={`w-fit rounded-full px-3 py-1 text-sm font-semibold capitalize ${getStatusClasses(
                                                        booking.status
                                                    )}`}
                                                >
                                                    {booking.status}
                                                </span>

                                            </div>

                                            {/* Booking Information */}
                                            <div className="mt-5 grid gap-4 rounded-xl bg-gray-50 p-4 sm:grid-cols-2 lg:grid-cols-4">

                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Guest
                                                    </p>

                                                    <p className="mt-1 font-semibold text-gray-900">
                                                        {booking.user?.name ||
                                                            "User"}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Email
                                                    </p>

                                                    <p className="mt-1 break-all font-semibold text-gray-900">
                                                        {booking.user?.email ||
                                                            "N/A"}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Date
                                                    </p>

                                                    <p className="mt-1 font-semibold text-gray-900">
                                                        {new Date(
                                                            booking.date
                                                        ).toLocaleDateString()}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-sm text-gray-500">
                                                        Guests
                                                    </p>

                                                    <p className="mt-1 font-semibold text-gray-900">
                                                        {booking.guests}
                                                    </p>
                                                </div>

                                            </div>

                                            {/* Message */}
                                            {booking.message && (
                                                <div className="mt-4">
                                                    <p className="text-sm font-medium text-gray-500">
                                                        Guest Message
                                                    </p>

                                                    <p className="mt-1 text-gray-700">
                                                        {booking.message}
                                                    </p>
                                                </div>
                                            )}

                                            {/* Property Price */}
                                            {property?.price && (
                                                <p className="mt-4 font-bold text-blue-600">
                                                    PKR{" "}
                                                    {property.price.toLocaleString()}
                                                </p>
                                            )}

                                            {/* Actions */}
                                            <div className="mt-5 flex flex-wrap gap-3">

                                                <Link
                                                    to={`/properties/${property?._id}`}
                                                    className="rounded-lg bg-blue-600 px-5 py-2 font-semibold text-white hover:bg-blue-700"
                                                >
                                                    View Property
                                                </Link>

                                                {booking.status ===
                                                    "pending" && (
                                                        <>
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
                                                        </>
                                                    )}

                                            </div>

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

export default AgentBookings;