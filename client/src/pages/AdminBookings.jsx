import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

function AdminBookings() {
    const { user } = useAuth();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(null);
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setLoading(true);

                const response = await api.get("/admin/bookings");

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
            await api.put(
                `/admin/bookings/${bookingId}/confirm`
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
                "Booking confirmed successfully!"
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
                `/admin/bookings/${bookingId}/reject`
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
                "Booking rejected successfully!"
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

    // Filter bookings based on status and search term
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

    const pendingBookings = bookings.filter(
        (booking) => booking.status === "pending"
    );

    const confirmedBookings = bookings.filter(
        (booking) => booking.status === "confirmed"
    );

    const rejectedBookings = bookings.filter(
        (booking) => booking.status === "rejected"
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
                    Loading bookings...
                </p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/admin-dashboard"
                        className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                        ← Back to Admin Dashboard
                    </Link>

                    <h1 className="mt-4 text-4xl font-bold text-gray-900">
                        Manage Bookings
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Welcome back, {user?.name}. Manage all
                        booking requests.
                    </p>
                </div>


                {/* Statistics */}
                <div className="mb-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Total */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Total
                        </p>

                        <p className="mt-2 text-3xl font-bold text-gray-900">
                            {bookings.length}
                        </p>
                    </div>

                    {/* Pending */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Pending
                        </p>

                        <p className="mt-2 text-3xl font-bold text-yellow-600">
                            {pendingBookings.length}
                        </p>
                    </div>

                    {/* Confirmed */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Confirmed
                        </p>

                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {confirmedBookings.length}
                        </p>
                    </div>

                    {/* Rejected */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Rejected
                        </p>

                        <p className="mt-2 text-3xl font-bold text-red-600">
                            {rejectedBookings.length}
                        </p>
                    </div>

                </div>

                {/* Booking Filters */}
                <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">

                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

                        {/* Title */}
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">
                                Filter Bookings
                            </h2>

                            <p className="text-sm text-gray-500">
                                Search and filter booking requests.
                            </p>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-col gap-3 sm:flex-row">

                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                                placeholder="Search customer or property..."
                                className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-700 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:w-80"
                            />

                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(e.target.value)
                                }
                                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            >
                                <option value="all">All Bookings</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="rejected">Rejected</option>
                                <option value="cancelled">Cancelled</option>
                            </select>

                        </div>

                    </div>

                    {/* Result count */}
                    <p className="mt-4 border-t border-gray-100 pt-4 text-sm text-gray-500">
                        Showing{" "}
                        <span className="font-semibold text-gray-700">
                            {filteredBookings.length}
                        </span>{" "}
                        of{" "}
                        <span className="font-semibold text-gray-700">
                            {bookings.length}
                        </span>{" "}
                        bookings
                    </p>

                </div>


                {/* Bookings */}
                {filteredBookings.length === 0 ? (
                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900">
                            No bookings found
                        </h2>

                        <p className="mt-2 text-gray-600">
                            No bookings match the selected filter.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">

                        {filteredBookings.map((booking) => (
                            <div
                                key={booking._id}
                                className="rounded-2xl bg-white p-6 shadow-sm"
                            >
                                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                                    {/* Booking information */}
                                    <div className="space-y-2">

                                        <h2 className="text-xl font-bold text-gray-900">
                                            {booking.property?.title ||
                                                "Property"}
                                        </h2>

                                        <p className="text-sm text-gray-500">
                                            📍{" "}
                                            {booking.property?.location ||
                                                "Unknown location"}
                                        </p>

                                        <div className="pt-2">
                                            <p className="text-sm text-gray-600">
                                                Customer:
                                                <span className="ml-1 font-semibold text-gray-900">
                                                    {booking.user?.name ||
                                                        "Unknown"}
                                                </span>
                                            </p>

                                            <p className="text-sm text-gray-500">
                                                {booking.user?.email ||
                                                    "No email"}
                                            </p>
                                        </div>

                                    </div>

                                    {/* Details */}
                                    <div className="flex flex-col gap-3 lg:items-end">

                                        <span
                                            className={`w-fit rounded-full px-3 py-1 text-sm font-semibold capitalize ${getStatusClasses(
                                                booking.status
                                            )}`}
                                        >
                                            {booking.status}
                                        </span>

                                        <p className="text-sm text-gray-600">
                                            Booking Date:{" "}
                                            <span className="font-semibold">
                                                {new Date(
                                                    booking.date
                                                ).toLocaleDateString()}
                                            </span>
                                        </p>

                                        <p className="text-sm text-gray-600">
                                            Guests:{" "}
                                            <span className="font-semibold">
                                                {booking.guests}
                                            </span>
                                        </p>

                                    </div>
                                </div>

                                {/* Customer message */}
                                {booking.message && (
                                    <div className="mt-5 rounded-xl bg-gray-50 p-4">
                                        <p className="text-sm font-medium text-gray-700">
                                            Customer Message
                                        </p>

                                        <p className="mt-1 text-sm text-gray-600">
                                            {booking.message}
                                        </p>
                                    </div>
                                )}

                                {/* Admin Actions */}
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
                                            className="rounded-lg bg-green-600 px-5 py-2 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {actionLoading ===
                                                booking._id
                                                ? "Processing..."
                                                : "Confirm Booking"}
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
                                            className="rounded-lg bg-red-50 px-5 py-2 font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {actionLoading ===
                                                booking._id
                                                ? "Processing..."
                                                : "Reject Booking"}
                                        </button>

                                    </div>
                                )}
                            </div>
                        ))}

                    </div>
                )}
            </div>
        </main>
    );
}

export default AdminBookings;