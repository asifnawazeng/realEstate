import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);

                const response = await api.get("/admin/users");

                setUsers(response.data.users || []);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Unable to load users."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    const handleRoleChange = async (userId, newRole) => {
        const confirmed = window.confirm(
            `Are you sure you want to change this user's role to ${newRole}?`
        );

        if (!confirmed) {
            return;
        }

        setUpdatingId(userId);

        try {
            const response = await api.put(
                `/admin/users/${userId}/role`,
                {
                    role: newRole,
                }
            );

            const updatedUser = response.data.user;

            setUsers((previous) =>
                previous.map((user) =>
                    user._id === userId
                        ? updatedUser
                        : user
                )
            );
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to update user role."
            );
        } finally {
            setUpdatingId(null);
        }
    };

    const getRoleClasses = (role) => {
        switch (role) {
            case "admin":
                return "bg-purple-50 text-purple-600";

            case "agent":
                return "bg-blue-50 text-blue-600";

            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    if (loading) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="text-gray-600">
                    Loading users...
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
                        Manage Users
                    </h1>

                    <p className="mt-2 text-gray-600">
                        View users and manage their roles.
                    </p>
                </div>

                {/* Users Table */}
                <div className="overflow-hidden rounded-2xl bg-white shadow-sm">

                    {users.length === 0 ? (
                        <div className="p-10 text-center">
                            <h2 className="text-xl font-bold text-gray-900">
                                No users found.
                            </h2>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead className="border-b border-gray-200 bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                            Name
                                        </th>

                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                            Email
                                        </th>

                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                            Role
                                        </th>

                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                            Joined
                                        </th>

                                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {users.map((user) => (
                                        <tr
                                            key={user._id}
                                            className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                                        >

                                            {/* Name */}
                                            <td className="px-6 py-4">
                                                <p className="font-semibold text-gray-900">
                                                    {user.name}
                                                </p>
                                            </td>

                                            {/* Email */}
                                            <td className="px-6 py-4 text-gray-600">
                                                {user.email}
                                            </td>

                                            {/* Role */}
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${getRoleClasses(
                                                        user.role
                                                    )}`}
                                                >
                                                    {user.role}
                                                </span>
                                            </td>

                                            {/* Joined */}
                                            <td className="px-6 py-4 text-sm text-gray-500">
                                                {new Date(
                                                    user.createdAt
                                                ).toLocaleDateString()}
                                            </td>

                                            {/* Action */}
                                            <td className="px-6 py-4">

                                                {user.role === "admin" ? (
                                                    <span className="text-sm font-medium text-gray-400">
                                                        Protected
                                                    </span>
                                                ) : (
                                                    <select
                                                        value={user.role}
                                                        disabled={
                                                            updatingId ===
                                                            user._id
                                                        }
                                                        onChange={(event) =>
                                                            handleRoleChange(
                                                                user._id,
                                                                event.target.value
                                                            )
                                                        }
                                                        className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                                                    >
                                                        <option value="user">
                                                            User
                                                        </option>

                                                        <option value="agent">
                                                            Agent
                                                        </option>
                                                    </select>
                                                )}

                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

            </div>
        </main>
    );
}

export default AdminUsers;