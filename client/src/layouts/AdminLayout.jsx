import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminLayout({ children }) {
    const { user } = useAuth();

    const navLinkClasses = ({ isActive }) =>
        `block rounded-lg px-4 py-3 text-sm font-semibold transition ${isActive
            ? "bg-blue-600 text-white"
            : "text-gray-700 hover:bg-gray-100"
        }`;

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Admin Header */}
            <header className="border-b border-gray-200 bg-white">
                <div className="flex h-16 items-center justify-between px-6">

                    <Link
                        to="/"
                        className="text-2xl font-bold text-blue-600"
                    >
                        RealEstate
                    </Link>

                    <div className="flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-semibold text-gray-900">
                                {user?.name}
                            </p>

                            <p className="text-xs capitalize text-gray-500">
                                {user?.role}
                            </p>
                        </div>

                        <Link
                            to="/"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                        >
                            View Site
                        </Link>
                    </div>

                </div>
            </header>

            {/* Main Admin Area */}
            <div className="flex min-h-[calc(100vh-4rem)]">

                {/* Sidebar */}
                <aside className="hidden w-64 shrink-0 border-r border-gray-200 bg-white p-5 md:block">

                    <div className="mb-6">
                        <p className="px-4 text-xs font-bold uppercase tracking-wider text-gray-400">
                            Admin Panel
                        </p>
                    </div>

                    <nav className="space-y-2">

                        <NavLink
                            to="/admin-dashboard"
                            className={navLinkClasses}
                        >
                            📊 Dashboard
                        </NavLink>

                        <NavLink
                            to="/admin/users"
                            className={navLinkClasses}
                        >
                            👥 Users
                        </NavLink>

                        <NavLink
                            to="/admin/properties"
                            className={navLinkClasses}
                        >
                            🏠 Properties
                        </NavLink>

                        <NavLink
                            to="/admin/bookings"
                            className={navLinkClasses}
                        >
                            📅 Bookings
                        </NavLink>

                    </nav>

                    <div className="mt-8 border-t border-gray-200 pt-5">

                        <Link
                            to="/"
                            className="block rounded-lg px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                        >
                            ← Back to Website
                        </Link>

                    </div>

                </aside>

                {/* Page Content */}
                <main className="min-w-0 flex-1">
                    {children}
                </main>

            </div>
        </div>
    );
}

export default AdminLayout;