import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const {
        user,
        logout,
        favorites,
    } = useAuth();

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const handleLogout = () => {
        closeMenu();
        logout();
    };

    return (
        <nav className="border-b border-gray-200 bg-white">
            <div className="mx-auto max-w-7xl px-6">

                <div className="flex h-16 items-center justify-between">

                    {/* Logo */}
                    <Link
                        to="/"
                        onClick={closeMenu}
                        className="text-2xl font-bold text-blue-600"
                    >
                        RealEstate
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-6 md:flex">

                        <Link
                            to="/"
                            className="text-gray-700 transition hover:text-blue-600"
                        >
                            Home
                        </Link>

                        <Link
                            to="/properties"
                            className="text-gray-700 transition hover:text-blue-600"
                        >
                            Properties
                        </Link>

                        {user ? (
                            <>
                                {/* Agent Links */}
                                {user.role === "agent" && (
                                    <>
                                        <Link
                                            to="/properties/create"
                                            className="text-gray-700 transition hover:text-blue-600"
                                        >
                                            Add Property
                                        </Link>

                                        <Link
                                            to="/my-properties"
                                            className="text-gray-700 transition hover:text-blue-600"
                                        >
                                            My Properties
                                        </Link>

                                        <Link
                                            to="/agent-dashboard"
                                            className="text-gray-700 transition hover:text-blue-600"
                                        >
                                            Agent Dashboard
                                        </Link>
                                    </>
                                )}

                                {/* Admin */}
                                {user.role === "admin" && (
                                    <Link
                                        to="/admin-dashboard"
                                        className="text-gray-700 transition hover:text-blue-600"
                                    >
                                        Admin Dashboard
                                    </Link>
                                )}

                                {/* Favorites */}
                                <Link
                                    to="/my-favorites"
                                    className="flex items-center gap-1 text-gray-700 transition hover:text-blue-600"
                                >
                                    ❤️ Favorites

                                    {favorites.length > 0 && (
                                        <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                                            {favorites.length}
                                        </span>
                                    )}
                                </Link>

                                {/* My Bookings */}
                                <Link
                                    to="/my-bookings"
                                    className="text-gray-700 transition hover:text-blue-600"
                                >
                                    My Bookings
                                </Link>

                                {/* Profile */}
                                <Link
                                    to="/profile"
                                    className="text-gray-700 transition hover:text-blue-600"
                                >
                                    Profile
                                </Link>

                                {/* Logout */}
                                <button
                                    type="button"
                                    onClick={logout}
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-gray-700 transition hover:text-blue-600"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
                                >
                                    Register
                                </Link>
                            </>
                        )}

                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() =>
                            setIsMenuOpen(!isMenuOpen)
                        }
                        className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
                        aria-label="Toggle navigation menu"
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        ) : (
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        )}
                    </button>

                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="border-t border-gray-100 py-4 md:hidden">

                        <div className="flex flex-col gap-1">

                            <Link
                                to="/"
                                onClick={closeMenu}
                                className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                            >
                                Home
                            </Link>

                            <Link
                                to="/properties"
                                onClick={closeMenu}
                                className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                            >
                                Properties
                            </Link>

                            {user ? (
                                <>
                                    {/* Agent Mobile Links */}
                                    {user.role === "agent" && (
                                        <>
                                            <Link
                                                to="/properties/create"
                                                onClick={closeMenu}
                                                className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                            >
                                                Add Property
                                            </Link>

                                            <Link
                                                to="/my-properties"
                                                onClick={closeMenu}
                                                className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                            >
                                                My Properties
                                            </Link>

                                            <Link
                                                to="/agent-dashboard"
                                                onClick={closeMenu}
                                                className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                            >
                                                Agent Dashboard
                                            </Link>
                                        </>
                                    )}

                                    {/* Admin Mobile Link */}
                                    {user.role === "admin" && (
                                        <Link
                                            to="/admin-dashboard"
                                            onClick={closeMenu}
                                            className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                        >
                                            Admin Dashboard
                                        </Link>
                                    )}

                                    {/* Favorites */}
                                    <Link
                                        to="/my-favorites"
                                        onClick={closeMenu}
                                        className="flex items-center justify-between rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                    >
                                        <span>
                                            ❤️ Favorites
                                        </span>

                                        {favorites.length > 0 && (
                                            <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">
                                                {favorites.length}
                                            </span>
                                        )}
                                    </Link>

                                    {/* My Bookings */}
                                    <Link
                                        to="/my-bookings"
                                        onClick={closeMenu}
                                        className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                    >
                                        My Bookings
                                    </Link>

                                    {/* Profile */}
                                    <Link
                                        to="/profile"
                                        onClick={closeMenu}
                                        className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                    >
                                        Profile
                                    </Link>

                                    {/* Logout */}
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="mt-2 rounded-lg border border-gray-300 px-4 py-3 text-left font-semibold text-gray-700 hover:bg-gray-100"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        onClick={closeMenu}
                                        className="rounded-lg px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                                    >
                                        Login
                                    </Link>

                                    <Link
                                        to="/register"
                                        onClick={closeMenu}
                                        className="mt-1 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}

                        </div>
                    </div>
                )}

            </div>
        </nav>
    );
}

export default Navbar;