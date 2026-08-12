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
            <main className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-gray-600">
                    Loading profile...
                </p>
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

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-4xl">

                {/* Profile Header */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

                    <div className="h-32 bg-gray-900" />

                    <div className="px-8 pb-8">

                        <div className="-mt-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

                            {/* Avatar + Name */}
                            <div className="flex items-end gap-4">

                                <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-gray-200 text-3xl font-bold text-gray-700 shadow-md">
                                    {initials}
                                </div>

                                <div className="pb-2">
                                    <h1 className="text-2xl font-bold text-gray-900">
                                        {profile?.name || "User"}
                                    </h1>

                                    <p className="text-gray-500">
                                        {profile?.email}
                                    </p>
                                </div>

                            </div>

                            {/* Edit Button */}
                            <Link
                                to="/profile/edit"
                                className="rounded-lg bg-gray-900 px-5 py-2.5 text-center font-medium text-white transition hover:bg-gray-800"
                            >
                                Edit Profile
                            </Link>

                        </div>

                    </div>
                </div>

                {/* Personal Information */}
                <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-gray-900">
                            Personal Information
                        </h2>
                    </div>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2">

                        {/* Name */}
                        <div>
                            <p className="text-sm text-gray-500">
                                Full Name
                            </p>

                            <p className="mt-1 font-medium text-gray-900">
                                {profile?.name || "Not provided"}
                            </p>
                        </div>

                        {/* Email */}
                        <div>
                            <p className="text-sm text-gray-500">
                                Email Address
                            </p>

                            <p className="mt-1 font-medium text-gray-900">
                                {profile?.email || "Not provided"}
                            </p>
                        </div>

                        {/* Phone */}
                        <div>
                            <p className="text-sm text-gray-500">
                                Phone Number
                            </p>

                            <p className="mt-1 font-medium text-gray-900">
                                {profile?.phone || "Not provided"}
                            </p>
                        </div>

                        {/* Role */}
                        <div>
                            <p className="text-sm text-gray-500">
                                Account Role
                            </p>

                            <span className="mt-1 inline-block rounded-full bg-gray-100 px-3 py-1 text-sm font-medium capitalize text-gray-700">
                                {profile?.role || "user"}
                            </span>
                        </div>

                    </div>
                </div>

                {/* Account Overview */}
                <div className="mt-6 rounded-2xl bg-white p-8 shadow-sm">

                    <h2 className="text-xl font-bold text-gray-900">
                        Account Overview
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">

                        <Link
                            to="/my-properties"
                            className="rounded-xl border border-gray-200 p-5 transition hover:border-gray-400 hover:shadow-sm"
                        >
                            <p className="text-sm text-gray-500">
                                My Properties
                            </p>

                            <p className="mt-2 font-semibold text-gray-900">
                                Manage your properties
                            </p>
                        </Link>

                        <Link
                            to="/my-favorites"
                            className="rounded-xl border border-gray-200 p-5 transition hover:border-gray-400 hover:shadow-sm"
                        >
                            <p className="text-sm text-gray-500">
                                My Favorites
                            </p>

                            <p className="mt-2 font-semibold text-gray-900">
                                View saved properties
                            </p>
                        </Link>

                        <Link
                            to="/profile/password"
                            className="rounded-xl border border-gray-200 p-5 transition hover:border-gray-400 hover:shadow-sm"
                        >
                            <p className="text-sm text-gray-500">
                                Security
                            </p>

                            <p className="mt-2 font-semibold text-gray-900">
                                Change Password
                            </p>
                        </Link>
                    </div>
                </div>

            </div>
        </main>
    );
}

export default Profile;