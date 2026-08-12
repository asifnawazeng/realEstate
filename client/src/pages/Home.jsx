import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";

function Home() {
    const navigate = useNavigate();

    const [search, setSearch] = useState({
        location: "",
        type: "",
        purpose: "",
    });

    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleSearchChange = (e) => {
        setSearch({
            ...search,
            [e.target.name]: e.target.value,
        });
    };

    const handleSearch = (e) => {
        e.preventDefault();

        const params = new URLSearchParams();

        if (search.location) {
            params.set("location", search.location);
        }

        if (search.type) {
            params.set("type", search.type);
        }

        if (search.purpose) {
            params.set("purpose", search.purpose);
        }

        navigate(`/properties?${params.toString()}`);
    };

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const response = await api.get("/properties");

                setProperties(response.data.properties || []);
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load properties."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProperties();
    }, []);

    return (
        <main className="overflow-hidden">

            {/* ================= HERO ================= */}
            <section className="bg-gray-900">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">

                    <div className="max-w-3xl">

                        <span className="inline-block rounded-full bg-blue-600/20 px-3 py-1.5 text-xs font-semibold text-blue-400 sm:px-4 sm:py-2 sm:text-sm">
                            Find a place you'll love
                        </span>

                        <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl">
                            Find Your Perfect
                            <span className="block text-blue-500 sm:inline">
                                {" "}Property
                            </span>
                        </h1>

                        <p className="mt-5 max-w-2xl text-base leading-7 text-gray-300 sm:mt-6 sm:text-lg sm:leading-8">
                            Discover houses, apartments, villas, and
                            commercial properties in the locations you
                            love. Find the right property for your
                            lifestyle and budget.
                        </p>

                    </div>

                    {/* Search Box */}
                    <form
                        onSubmit={handleSearch}
                        className="mt-8 max-w-5xl rounded-2xl bg-white p-4 shadow-2xl sm:mt-10 sm:p-5"
                    >
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                            {/* Location */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    name="location"
                                    value={search.location}
                                    onChange={handleSearchChange}
                                    placeholder="Islamabad, Lahore..."
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:text-base"
                                />
                            </div>

                            {/* Property Type */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Property Type
                                </label>

                                <select
                                    name="type"
                                    value={search.type}
                                    onChange={handleSearchChange}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:text-base"
                                >
                                    <option value="">
                                        Any Type
                                    </option>

                                    <option value="House">
                                        House
                                    </option>

                                    <option value="Apartment">
                                        Apartment
                                    </option>

                                    <option value="Villa">
                                        Villa
                                    </option>

                                    <option value="Commercial">
                                        Commercial
                                    </option>
                                </select>
                            </div>

                            {/* Purpose */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Purpose
                                </label>

                                <select
                                    name="purpose"
                                    value={search.purpose}
                                    onChange={handleSearchChange}
                                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:text-base"
                                >
                                    <option value="">
                                        Buy or Rent
                                    </option>

                                    <option value="For Sale">
                                        For Sale
                                    </option>

                                    <option value="For Rent">
                                        For Rent
                                    </option>
                                </select>
                            </div>

                            {/* Search Button */}
                            <div className="flex items-end">
                                <button
                                    type="submit"
                                    className="w-full rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:text-base"
                                >
                                    Search Properties
                                </button>
                            </div>

                        </div>
                    </form>

                </div>
            </section>


            {/* ================= CATEGORIES ================= */}
            <section className="bg-white py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                            Explore Properties
                        </h2>

                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
                            Find the perfect property based on your
                            needs and lifestyle.
                        </p>
                    </div>

                    <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">

                        {/* House */}
                        <Link
                            to="/properties?type=House"
                            className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl sm:h-12 sm:w-12 sm:text-2xl">
                                🏠
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-gray-900 sm:mt-5 sm:text-xl">
                                Houses
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                Comfortable homes for families
                                and everyday living.
                            </p>

                            <span className="mt-4 inline-block text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                                Explore Houses →
                            </span>
                        </Link>


                        {/* Apartments */}
                        <Link
                            to="/properties?type=Apartment"
                            className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl sm:h-12 sm:w-12 sm:text-2xl">
                                🏢
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-gray-900 sm:mt-5 sm:text-xl">
                                Apartments
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                Modern apartments in convenient
                                locations.
                            </p>

                            <span className="mt-4 inline-block text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                                Explore Apartments →
                            </span>
                        </Link>


                        {/* Villas */}
                        <Link
                            to="/properties?type=Villa"
                            className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl sm:h-12 sm:w-12 sm:text-2xl">
                                🏡
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-gray-900 sm:mt-5 sm:text-xl">
                                Villas
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                Premium villas with luxury
                                facilities and space.
                            </p>

                            <span className="mt-4 inline-block text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                                Explore Villas →
                            </span>
                        </Link>


                        {/* Commercial */}
                        <Link
                            to="/properties?type=Commercial"
                            className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6"
                        >
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl sm:h-12 sm:w-12 sm:text-2xl">
                                🏬
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-gray-900 sm:mt-5 sm:text-xl">
                                Commercial
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600">
                                Offices, shops, and commercial
                                spaces for your business.
                            </p>

                            <span className="mt-4 inline-block text-sm font-semibold text-blue-600 group-hover:text-blue-700">
                                Explore Commercial →
                            </span>
                        </Link>

                    </div>

                </div>
            </section>


            {/* ================= FEATURED PROPERTIES ================= */}
            <section className="bg-gray-50 py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                                Featured Properties
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-600 sm:text-base">
                                Explore some of the latest properties
                                available on our platform.
                            </p>
                        </div>

                        <Link
                            to="/properties"
                            className="w-fit text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base"
                        >
                            View All Properties →
                        </Link>

                    </div>


                    {loading ? (
                        <div className="mt-8 rounded-2xl bg-white py-14 text-center shadow-sm sm:mt-10 sm:py-16">
                            <p className="text-sm text-gray-600 sm:text-base">
                                Loading properties...
                            </p>
                        </div>
                    ) : properties.length === 0 ? (
                        <div className="mt-8 rounded-2xl bg-white p-8 text-center shadow-sm sm:mt-10 sm:p-12">
                            <h3 className="text-lg font-semibold text-gray-900 sm:text-xl">
                                No properties available
                            </h3>

                            <p className="mt-2 text-sm text-gray-600 sm:text-base">
                                Check back later for new properties.
                            </p>
                        </div>
                    ) : (
                        <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                            {properties.slice(0, 6).map((property) => (
                                <PropertyCard
                                    key={property._id}
                                    property={property}
                                />
                            ))}
                        </div>
                    )}

                </div>
            </section>


            {/* ================= WHY CHOOSE US ================= */}
            <section className="bg-white py-12 sm:py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                            Why Choose Us?
                        </h2>

                        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
                            Everything you need to find, manage, and
                            book your next property.
                        </p>
                    </div>


                    <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-3">

                        <div className="rounded-2xl border border-gray-200 p-6 text-center sm:p-8">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-xl sm:h-14 sm:w-14 sm:text-2xl">
                                🏠
                            </div>

                            <h3 className="mt-4 text-lg font-bold text-gray-900 sm:mt-5 sm:text-xl">
                                Wide Selection
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                                Browse different types of properties
                                in locations across Pakistan.
                            </p>
                        </div>


                        <div className="rounded-2xl border border-gray-200 p-6 text-center sm:p-8">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-xl sm:h-14 sm:w-14 sm:text-2xl">
                                🔒
                            </div>

                            <h3 className="mt-4 text-lg font-bold text-gray-900 sm:mt-5 sm:text-xl">
                                Secure Booking
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                                Submit booking requests securely and
                                track their status from your account.
                            </p>
                        </div>


                        <div className="rounded-2xl border border-gray-200 p-6 text-center sm:p-8">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-purple-50 text-xl sm:h-14 sm:w-14 sm:text-2xl">
                                🤝
                            </div>

                            <h3 className="mt-4 text-lg font-bold text-gray-900 sm:mt-5 sm:text-xl">
                                Trusted Agents
                            </h3>

                            <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                                Connect with property owners and
                                agents through one convenient platform.
                            </p>
                        </div>

                    </div>

                </div>
            </section>


            {/* ================= CTA ================= */}
            <section className="bg-blue-600">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">

                    <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left md:gap-8">

                        <div>
                            <h2 className="text-2xl font-bold text-white sm:text-3xl">
                                Have a property to list?
                            </h2>

                            <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                                Join our platform and showcase your
                                property to potential customers.
                            </p>
                        </div>

                        <Link
                            to="/register"
                            className="w-full rounded-lg bg-white px-6 py-3 text-center text-sm font-semibold text-blue-600 transition hover:bg-gray-100 sm:w-auto sm:text-base"
                        >
                            Get Started →
                        </Link>

                    </div>

                </div>
            </section>

        </main>
    );
}

export default Home;