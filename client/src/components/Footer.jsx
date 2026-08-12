import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Footer() {
    const { user } = useAuth();

    return (
        <footer className="border-t border-gray-200 bg-gray-900 text-gray-300">
            <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">

                {/* Main Footer */}
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link
                            to="/"
                            className="text-2xl font-bold text-white"
                        >
                            RealEstate
                        </Link>

                        <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
                            Find your perfect property with our trusted
                            real estate platform. Browse, book, and manage
                            properties with ease.
                        </p>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Explore
                        </h3>

                        <ul className="mt-4 space-y-3 text-sm">

                            <li>
                                <Link
                                    to="/"
                                    className="transition hover:text-white"
                                >
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/properties"
                                    className="transition hover:text-white"
                                >
                                    Properties
                                </Link>
                            </li>

                        </ul>
                    </div>

                    {/* Account / Management */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            {user?.role === "admin"
                                ? "Administration"
                                : user?.role === "agent"
                                    ? "Agent"
                                    : "Account"}
                        </h3>

                        <ul className="mt-4 space-y-3 text-sm">

                            {!user ? (
                                <>
                                    <li>
                                        <Link
                                            to="/login"
                                            className="transition hover:text-white"
                                        >
                                            Login
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/register"
                                            className="transition hover:text-white"
                                        >
                                            Create Account
                                        </Link>
                                    </li>
                                </>
                            ) : user.role === "admin" ? (
                                <>
                                    <li>
                                        <Link
                                            to="/admin-dashboard"
                                            className="transition hover:text-white"
                                        >
                                            Admin Dashboard
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/profile"
                                            className="transition hover:text-white"
                                        >
                                            Profile
                                        </Link>
                                    </li>
                                </>
                            ) : user.role === "agent" ? (
                                <>
                                    <li>
                                        <Link
                                            to="/agent-dashboard"
                                            className="transition hover:text-white"
                                        >
                                            Agent Dashboard
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/properties/create"
                                            className="transition hover:text-white"
                                        >
                                            Add Property
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/my-properties"
                                            className="transition hover:text-white"
                                        >
                                            My Properties
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/profile"
                                            className="transition hover:text-white"
                                        >
                                            Profile
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link
                                            to="/my-favorites"
                                            className="transition hover:text-white"
                                        >
                                            Favorites
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/my-bookings"
                                            className="transition hover:text-white"
                                        >
                                            My Bookings
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            to="/profile"
                                            className="transition hover:text-white"
                                        >
                                            Profile
                                        </Link>
                                    </li>
                                </>
                            )}

                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                            Contact
                        </h3>

                        <div className="mt-4 space-y-3 text-sm text-gray-400">

                            <p className="break-words">
                                📍 Islamabad, Pakistan
                            </p>

                            <p className="break-all">
                                ✉️ support@realestate.com
                            </p>

                            <p>
                                📞 +92 3141540891
                            </p>

                        </div>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-10 border-t border-gray-800 pt-6">

                    <div className="flex flex-col gap-3 text-center text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">

                        <p>
                            © {new Date().getFullYear()} RealEstate.
                            All rights reserved.
                        </p>

                        <p>
                            Built with React & Node.js
                        </p>

                    </div>

                </div>

            </div>
        </footer>
    );
}

export default Footer;