import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import { Link } from "react-router-dom";
function AdminDashboard() {
    const { user } = useAuth();

    const [statistics, setStatistics] = useState({
        totalUsers: 0,
        totalAgents: 0,
        totalAdmins: 0,
        totalProperties: 0,
        totalBookings: 0,
        pendingBookings: 0,
        confirmedBookings: 0,
    });
    const [recentUsers, setRecentUsers] = useState([]);
    const [recentProperties, setRecentProperties] = useState([]);
    const [recentBookings, setRecentBookings] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);

                const response = await api.get(
                    "/admin/dashboard"
                );

                setStatistics(
                    response.data.statistics
                );

                setRecentUsers(response.data.recentUsers || []);
                setRecentProperties(response.data.recentProperties || []);
                setRecentBookings(response.data.recentBookings || []);

            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Unable to load admin dashboard."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-gray-600">
                    Loading admin dashboard...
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
                        Admin Dashboard
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Welcome back, {user?.name}.
                        Manage your real estate platform.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Users */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Total Users
                        </p>

                        <p className="mt-2 text-3xl font-bold text-gray-900">
                            {statistics.totalUsers}
                        </p>
                    </div>

                    {/* Agents */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Total Agents
                        </p>

                        <p className="mt-2 text-3xl font-bold text-blue-600">
                            {statistics.totalAgents}
                        </p>
                    </div>

                    {/* Properties */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Total Properties
                        </p>

                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {statistics.totalProperties}
                        </p>
                    </div>

                    {/* Bookings */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Total Bookings
                        </p>

                        <p className="mt-2 text-3xl font-bold text-purple-600">
                            {statistics.totalBookings}
                        </p>
                    </div>

                </div>

                {/* Booking Statistics */}
                <div className="mt-8 grid gap-6 md:grid-cols-3">

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Pending Bookings
                        </p>

                        <p className="mt-2 text-3xl font-bold text-yellow-600">
                            {statistics.pendingBookings}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Confirmed Bookings
                        </p>

                        <p className="mt-2 text-3xl font-bold text-green-600">
                            {statistics.confirmedBookings}
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm font-medium text-gray-500">
                            Admins
                        </p>

                        <p className="mt-2 text-3xl font-bold text-gray-900">
                            {statistics.totalAdmins}
                        </p>
                    </div>

                </div>


                {/* Recent Activity */}
                <div className="mt-8 grid gap-6 lg:grid-cols-3">

                    {/* Recent Users */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900">
                                Recent Users
                            </h2>

                            <Link
                                to="/admin/users"
                                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                            >
                                View All
                            </Link>
                        </div>

                        <div className="mt-5 space-y-4">
                            {recentUsers.length === 0 ? (
                                <p className="text-sm text-gray-500">
                                    No users yet.
                                </p>
                            ) : (
                                recentUsers.map((user) => (
                                    <div
                                        key={user._id}
                                        className="border-b border-gray-100 pb-3 last:border-0"
                                    >
                                        <p className="font-semibold text-gray-900">
                                            {user.name}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            {user.email}
                                        </p>

                                        <p className="mt-1 text-xs capitalize text-gray-400">
                                            {user.role}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Recent Properties */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900">
                                Recent Properties
                            </h2>

                            <Link
                                to="/admin/properties"
                                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                            >
                                View All
                            </Link>
                        </div>

                        <div className="mt-5 space-y-4">
                            {recentProperties.length === 0 ? (
                                <p className="text-sm text-gray-500">
                                    No properties yet.
                                </p>
                            ) : (
                                recentProperties.map((property) => (
                                    <div
                                        key={property._id}
                                        className="border-b border-gray-100 pb-3 last:border-0"
                                    >
                                        <p className="font-semibold text-gray-900">
                                            {property.title}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            📍 {property.location}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                            Owner:{" "}
                                            {property.owner?.name || "Unknown"}
                                        </p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Recent Bookings */}
                    <div className="rounded-2xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900">
                                Recent Bookings
                            </h2>

                            <Link
                                to="/admin/bookings"
                                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                            >
                                View All
                            </Link>
                        </div>

                        <div className="mt-5 space-y-4">
                            {recentBookings.length === 0 ? (
                                <p className="text-sm text-gray-500">
                                    No bookings yet.
                                </p>
                            ) : (
                                recentBookings.map((booking) => (
                                    <div
                                        key={booking._id}
                                        className="border-b border-gray-100 pb-3 last:border-0"
                                    >
                                        <p className="font-semibold text-gray-900">
                                            {booking.property?.title ||
                                                "Property"}
                                        </p>

                                        <p className="text-sm text-gray-500">
                                            Customer:{" "}
                                            {booking.user?.name || "Unknown"}
                                        </p>

                                        <span className="mt-1 inline-block text-xs capitalize text-gray-400">
                                            {booking.status}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                </div>
                {/* User Management */}
                <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900">
                        User Management
                    </h2>

                    <p className="mt-2 text-gray-600">
                        View and manage users and agents.
                    </p>

                    <Link
                        to="/admin/users"
                        className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Manage Users →
                    </Link>
                </div>

                {/* Booking Management */}
                <div className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900">
                        Booking Management
                    </h2>

                    <p className="mt-2 text-gray-600">
                        View all booking requests from customers.
                    </p>

                    <Link
                        to="/admin/bookings"
                        className="mt-5 inline-block rounded-lg bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
                    >
                        Manage Bookings →
                    </Link>
                </div>

                {/* Property Management */}
                <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-900">
                        Property Management
                    </h2>

                    <p className="mt-2 text-gray-600">
                        View and manage all properties listed on the platform.
                    </p>

                    <Link
                        to="/admin/properties"
                        className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Manage Properties →
                    </Link>
                </div>

            </div>
        </main>
    );
}

export default AdminDashboard;