import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateProperty() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        location: "",
        type: "House",
        purpose: "For Sale",
        bedrooms: "",
        bathrooms: "",
        area: "",
        image: "",
    });

    const [images, setImages] = useState([]);

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleImageChange = (e) => {
        setImages(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });

            images.forEach((image) => {
                data.append("images", image);
            });

            await api.post("/properties", data);

            navigate("/my-properties");
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to create property."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-3xl">

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900">
                        Add Property
                    </h1>

                    <p className="mt-2 text-gray-600">
                        List your property on our real estate platform.
                    </p>
                </div>

                <div className="rounded-2xl bg-white p-8 shadow-sm">

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6"
                    >

                        {/* Title */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Property Title
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Modern Family House"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Describe the property..."
                                rows="5"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Price + Area */}
                        <div className="grid gap-5 md:grid-cols-2">

                            <div>
                                <label className="mb-2 block font-medium">
                                    Price
                                </label>

                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="15000000"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium">
                                    Area (sq ft)
                                </label>

                                <input
                                    type="number"
                                    name="area"
                                    value={formData.area}
                                    onChange={handleChange}
                                    placeholder="2500"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                                />
                            </div>

                        </div>

                        {/* Location */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Islamabad, Pakistan"
                                required
                                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                            />
                        </div>

                        {/* Type + Purpose */}
                        <div className="grid gap-5 md:grid-cols-2">

                            <div>
                                <label className="mb-2 block font-medium">
                                    Property Type
                                </label>

                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3 px-4 py-3"
                                >
                                    <option value="House">House</option>
                                    <option value="Apartment">Apartment</option>
                                    <option value="Villa">Villa</option>
                                    <option value="Commercial">Commercial</option>
                                </select>
                            </div>

                            <div>
                                <label className="mb-2 block font-medium">
                                    Purpose
                                </label>

                                <select
                                    name="purpose"
                                    value={formData.purpose}
                                    onChange={handleChange}
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3"
                                >
                                    <option value="For Sale">For Sale</option>
                                    <option value="For Rent">For Rent</option>
                                </select>
                            </div>

                        </div>

                        {/* Bedrooms + Bathrooms */}
                        <div className="grid gap-5 md:grid-cols-2">

                            <div>
                                <label className="mb-2 block font-medium">
                                    Bedrooms
                                </label>

                                <input
                                    type="number"
                                    name="bedrooms"
                                    value={formData.bedrooms}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium">
                                    Bathrooms
                                </label>

                                <input
                                    type="number"
                                    name="bathrooms"
                                    value={formData.bathrooms}
                                    onChange={handleChange}
                                    min="0"
                                    required
                                    className="w-full rounded-lg border border-gray-300 px-4 py-3"
                                />
                            </div>

                        </div>

                        {/* Image URL */}
                        <div>
                            <label className="mb-2 block font-medium">
                                Property Images
                            </label>

                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                multiple
                                onChange={handleImageChange}
                                className="w-full rounded-lg border border-gray-300 px-4 py-3"
                            />

                            <p className="mt-2 text-sm text-gray-500">
                                You can upload up to 10 images. Maximum 5MB each.
                            </p>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                        >
                            {loading ? "Creating Property..." : "Add Property"}
                        </button>

                    </form>
                </div>
            </div>
        </main>
    );
}

export default CreateProperty;