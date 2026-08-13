import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Profile() {
    const { user } = useAuth();

    const [profile, setProfile] = useState(user);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/users/profile");

                setProfile(response.data.user);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Unable to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

                    <p className="mt-4 text-sm text-gray-600">
                        Loading profile...
                    </p>
                </div>
            </main>
        );
    }

    const initials = profile?.name
        ? profile.name
            .split(" ")
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "U";

    const role = profile?.role || "user";

    const roleStyles = {
        user: "bg-blue-50 text-blue-700 ring-blue-600/20",
        agent: "bg-green-50 text-green-700 ring-green-600/20",
        admin: "bg-purple-50 text-purple-700 ring-purple-600/20",
    };

    // Cloudinary profile image
    const profileImage = profile?.profileImage?.url;

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:py-12">
            <div className="mx-auto max-w-5xl">

                {/* Page Header */}
                <div className="mb-8">
                    <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                        Account
                    </p>

                    <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Manage your personal information and account settings.
                    </p>
                </div>

                {/* Profile Card */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200">

                    {/* Cover */}
                    <div className="relative h-36 bg-gray-900 sm:h-44">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-800 to-blue-900 opacity-90" />
                    </div>

                    {/* Profile Content */}
                    <div className="px-5 pb-8 pt-6 sm:px-8 sm:pb-8 sm:pt-8">

                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                            {/* Avatar + User Info */}
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

                                {/* Profile Image */}
                                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-lg sm:h-32 sm:w-32 sm:text-4xl">

                                    {profileImage ? (
                                        <img
                                            src={profileImage}
                                            alt={`${profile?.name || "User"} profile`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        initials
                                    )}

                                </div>

                                {/* User Info */}
                                <div>

                                    <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                                        {profile?.name || "User"}
                                    </h2>

                                    <p className="mt-1 break-all text-sm text-gray-500 sm:text-base">
                                        {profile?.email || "No email available"}
                                    </p>

                                    <div className="mt-3 flex flex-wrap items-center gap-2">

                                        {/* Role */}
                                        <span
                                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${roleStyles[role] ||
                                                "bg-gray-100 text-gray-700 ring-gray-500/20"
                                                }`}
                                        >
                                            {role}
                                        </span>

                                        {/* Phone */}
                                        {profile?.phone && (
                                            <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                                                📞 {profile.phone}
                                            </span>
                                        )}

                                    </div>

                                </div>
                            </div>

                            {/* Edit Button */}
                            <Link
                                to="/profile/edit"
                                className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
                            >
                                Edit Profile
                            </Link>

                        </div>
                    </div>
                </div>

                {/* Main Grid */}
                <div className="mt-6 grid gap-6 lg:grid-cols-3">

                    {/* Personal Information */}
                    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8 lg:col-span-2">

                        <div>
                            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                                Information
                            </p>

                            <h2 className="mt-1 text-xl font-bold text-gray-900">
                                Personal Information
                            </h2>
                        </div>

                        <div className="mt-6 grid gap-5 sm:grid-cols-2">

                            {/* Name */}
                            <div className="rounded-xl bg-gray-50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                    Full Name
                                </p>

                                <p className="mt-2 font-semibold text-gray-900">
                                    {profile?.name || "Not provided"}
                                </p>
                            </div>

                            {/* Email */}
                            <div className="rounded-xl bg-gray-50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                    Email Address
                                </p>

                                <p className="mt-2 break-all font-semibold text-gray-900">
                                    {profile?.email || "Not provided"}
                                </p>
                            </div>

                            {/* Phone */}
                            <div className="rounded-xl bg-gray-50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                    Phone Number
                                </p>

                                <p className="mt-2 font-semibold text-gray-900">
                                    {profile?.phone || "Not provided"}
                                </p>
                            </div>

                            {/* Role */}
                            <div className="rounded-xl bg-gray-50 p-4">
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                    Account Role
                                </p>

                                <span
                                    className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 ring-inset ${roleStyles[role] ||
                                        "bg-gray-100 text-gray-700 ring-gray-500/20"
                                        }`}
                                >
                                    {role}
                                </span>
                            </div>

                            {/* Profile Image */}
                            <div className="rounded-xl bg-gray-50 p-4 sm:col-span-2">
                                <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                                    Profile Picture
                                </p>

                                <p className="mt-2 font-semibold text-gray-900">
                                    {profileImage
                                        ? "Profile picture uploaded"
                                        : "No profile picture"}
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* Security */}
                    <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8">

                        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                            Security
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-gray-900">
                            Account Security
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-gray-600">
                            Keep your account secure by regularly updating
                            your password.
                        </p>

                        <Link
                            to="/profile/password"
                            className="mt-6 flex items-center justify-between rounded-xl border border-gray-200 p-4 transition hover:border-blue-200 hover:bg-blue-50"
                        >
                            <div>
                                <p className="font-semibold text-gray-900">
                                    Change Password
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    Update your account password
                                </p>
                            </div>

                            <span className="text-gray-400">
                                →
                            </span>
                        </Link>

                    </section>
                </div>

                {/* Account Overview */}
                <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8">

                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                            Quick Access
                        </p>

                        <h2 className="mt-1 text-xl font-bold text-gray-900">
                            Account Overview
                        </h2>

                        <p className="mt-2 text-sm text-gray-600">
                            Quickly access the areas of your account.
                        </p>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                        {/* Agent */}
                        {role === "agent" && (
                            <>
                                <Link
                                    to="/agent-dashboard"
                                    className="group rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-xl">
                                            📊
                                        </div>

                                        <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-green-600">
                                            →
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-semibold text-gray-900">
                                        Agent Dashboard
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Manage your real estate activities.
                                    </p>
                                </Link>

                                <Link
                                    to="/properties/create"
                                    className="group rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                                            🏠
                                        </div>

                                        <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                                            →
                                        </span>
                                    </div>

                                    <h3 className="mt-5 text-xl font-semibold text-gray-900">
                                        Add Property
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        List a new property on the platform.
                                    </p>
                                </Link>

                                <Link
                                    to="/my-properties"
                                    className="group rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-xl">
                                            🏘️
                                        </div>

                                        <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-purple-600">
                                            →
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-semibold text-gray-900">
                                        My Properties
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Manage your listed properties.
                                    </p>
                                </Link>
                            </>
                        )}

                        {/* Regular User */}
                        {role === "user" && (
                            <>
                                <Link
                                    to="/my-favorites"
                                    className="group rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:border-red-200 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-xl">
                                            ❤️
                                        </div>

                                        <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-red-600">
                                            →
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-semibold text-gray-900">
                                        My Favorites
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        View your saved properties.
                                    </p>
                                </Link>

                                <Link
                                    to="/my-bookings"
                                    className="group rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl">
                                            📅
                                        </div>

                                        <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                                            →
                                        </span>
                                    </div>

                                    <h3 className="mt-5 font-semibold text-gray-900">
                                        My Bookings
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Track your property bookings.
                                    </p>
                                </Link>
                            </>
                        )}

                        {/* Admin */}
                        {role === "admin" && (
                            <Link
                                to="/admin-dashboard"
                                className="group rounded-xl border border-gray-200 p-5 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-xl">
                                        🛡️
                                    </div>

                                    <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-purple-600">
                                        →
                                    </span>
                                </div>

                                <h3 className="mt-5 font-semibold text-gray-900">
                                    Admin Dashboard
                                </h3>

                                <p className="mt-1 text-sm text-gray-500">
                                    Manage and monitor the platform.
                                </p>
                            </Link>
                        )}

                    </div>
                </section>

            </div>
        </main>
    );
}

export default Profile;