import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";


function EditProperty() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [property, setProperty] = useState(null);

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
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [images, setImages] = useState([]);
    const [imagesToDelete, setImagesToDelete] = useState([]);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const response = await api.get(`/properties/${id}`);

                const fetchedProperty = response.data.property;

                setProperty(fetchedProperty);

                setFormData({
                    title: fetchedProperty.title || "",
                    description: fetchedProperty.description || "",
                    price: fetchedProperty.price || "",
                    location: fetchedProperty.location || "",
                    type: fetchedProperty.type || "House",
                    purpose: fetchedProperty.purpose || "For Sale",
                    bedrooms: fetchedProperty.bedrooms || "",
                    bathrooms: fetchedProperty.bathrooms || "",
                    area: fetchedProperty.area || "",
                });
            } catch (error) {
                toast.error(
                    error.response?.data?.message ||
                    "Failed to load property."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProperty();
    }, [id]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleImageChange = (e) => {
        const selectedFiles = Array.from(e.target.files);

        if (selectedFiles.length > 10) {
            toast.error("You can upload a maximum of 10 images.");
            return;
        }

        const validFiles = selectedFiles.filter((file) => {
            const validTypes = [
                "image/jpeg",
                "image/jpg",
                "image/png",
                "image/webp",
                "image/jfif",
            ];

            return validTypes.includes(file.type);
        });

        const invalidFiles = selectedFiles.filter(
            (file) => !validFiles.includes(file)
        );

        if (invalidFiles.length > 0) {
            toast.error("Only JPG, JPEG, PNG, WEBP, and JFIF images are allowed.");
            return;
        }

        const largeFiles = selectedFiles.filter(
            (file) => file.size > 5 * 1024 * 1024
        );

        if (largeFiles.length > 0) {
            toast.error("Each image must be smaller than 5MB.");
            return;
        }

        setImages(validFiles);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setSaving(true);

        try {
            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });

            data.set("price", Number(formData.price));
            data.set("bedrooms", Number(formData.bedrooms));
            data.set("bathrooms", Number(formData.bathrooms));
            data.set("area", Number(formData.area));

            images.forEach((image) => {
                data.append("images", image);
            });

            data.append(
                "imagesToDelete",
                JSON.stringify(imagesToDelete)
            );

            await api.put(`/properties/${id}`, data);

            navigate(`/properties/${id}`);
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to update property."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                Loading...
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
            <div className="mx-auto max-w-3xl">

                <h1 className="mb-8 text-4xl font-bold">
                    Edit Property
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 rounded-2xl bg-white p-8 shadow-sm"
                >

                    <div>
                        <label className="mb-2 block font-medium">
                            Title
                        </label>

                        <input
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border px-4 py-3"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                            required
                            className="w-full rounded-lg border px-4 py-3"
                        />
                    </div>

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
                                required
                                className="w-full rounded-lg border px-4 py-3"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block font-medium">
                                Area
                            </label>

                            <input
                                type="number"
                                name="area"
                                value={formData.area}
                                onChange={handleChange}
                                required
                                className="w-full rounded-lg border px-4 py-3"
                            />
                        </div>

                    </div>

                    <div>
                        <label className="mb-2 block font-medium">
                            Location
                        </label>

                        <input
                            name="location"
                            value={formData.location}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border px-4 py-3"
                        />
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block font-medium">
                                Type
                            </label>

                            <select
                                name="type"
                                value={formData.type}
                                onChange={handleChange}
                                className="w-full rounded-lg border px-4 py-3"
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
                                className="w-full rounded-lg border px-4 py-3"
                            >
                                <option value="For Sale">For Sale</option>
                                <option value="For Rent">For Rent</option>
                            </select>
                        </div>

                    </div>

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
                                className="w-full rounded-lg border px-4 py-3"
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
                                className="w-full rounded-lg border px-4 py-3"
                            />
                        </div>

                    </div>

                    {/* Existing Images */}
                    {property?.images?.length > 0 && (
                        <div>
                            <label className="mb-3 block font-medium">
                                Existing Images
                            </label>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                                {property.images.map((image, index) => {
                                    const isMarkedForDeletion =
                                        imagesToDelete.includes(image.public_id);

                                    return (
                                        <div
                                            key={image.public_id || index}
                                            className={`relative overflow-hidden rounded-lg border ${isMarkedForDeletion
                                                ? "opacity-40"
                                                : ""
                                                }`}
                                        >
                                            <img
                                                src={image.url}
                                                alt={`${property.title} ${index + 1}`}
                                                className="h-32 w-full object-cover"
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setImagesToDelete((prev) =>
                                                        prev.includes(image.public_id)
                                                            ? prev.filter(
                                                                (id) =>
                                                                    id !== image.public_id
                                                            )
                                                            : [...prev, image.public_id]
                                                    );
                                                }}
                                                className="absolute right-2 top-2 rounded-full bg-red-600 px-3 py-1 text-sm font-semibold text-white hover:bg-red-700"
                                            >
                                                {isMarkedForDeletion
                                                    ? "Undo"
                                                    : "Remove"}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Add New Images */}
                    <div>
                        <label className="mb-2 block font-medium">
                            Add New Images
                        </label>

                        <input
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/webp,image/jfif"
                            multiple
                            onChange={handleImageChange}
                            className="w-full rounded-lg border px-4 py-3"
                        />
                        <p className="mt-2 text-sm text-gray-500">
                            You can add up to 10 images. Maximum 5MB each.
                        </p>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                </form>
            </div>
        </main>
    );
}

export default EditProperty;