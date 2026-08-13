import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function EditProfile() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });

    const [profileImage, setProfileImage] = useState(null);
    const [previewImage, setPreviewImage] = useState("");
    const [removeProfileImage, setRemoveProfileImage] = useState(false);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/users/profile");

                const profile = response.data.user;

                setFormData({
                    name: profile.name || "",
                    email: profile.email || "",
                    phone: profile.phone || "",
                });

                setPreviewImage(
                    profile.profileImage?.url || ""
                );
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

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };


    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) {
            return;
        }

        const allowedTypes = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/webp",
            "image/jfif",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error(
                "Only JPG, PNG, JFIF and WebP images are allowed."
            );

            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error(
                "Profile image must be smaller than 5MB."
            );

            event.target.value = "";
            return;
        }

        // Release previous temporary preview URL
        if (previewImage?.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }

        const imageUrl = URL.createObjectURL(file);

        setProfileImage(file);
        setPreviewImage(imageUrl);

        // User selected a new image,
        // so cancel any previous remove request.
        setRemoveProfileImage(false);
    };

    const removeImage = () => {
        // Release temporary preview URL
        if (previewImage?.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }

        // Remove image from frontend preview
        setProfileImage(null);
        setPreviewImage("");

        // Tell backend to permanently remove
        // the existing Cloudinary image when saved.
        setRemoveProfileImage(true);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!formData.name.trim()) {
            toast.error("Name is required.");
            return;
        }

        if (!formData.email.trim()) {
            toast.error("Email is required.");
            return;
        }

        setSaving(true);

        try {
            const data = new FormData();

            data.append("name", formData.name.trim());
            data.append("email", formData.email.trim());
            data.append("phone", formData.phone.trim());

            // Upload new image if selected
            if (profileImage) {
                data.append("profileImage", profileImage);
            }

            // Tell backend to remove existing image
            if (removeProfileImage) {
                data.append("removeProfileImage", "true");
            }

            const response = await api.put(
                "/users/profile",
                data
            );

            toast.success(
                response.data.message ||
                "Profile updated successfully."
            );

            setTimeout(() => {
                navigate("/profile");
            }, 800);

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to update profile."
            );
        } finally {
            setSaving(false);
        }
    };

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

    const initials = formData.name
        ? formData.name
            .split(" ")
            .filter(Boolean)
            .map((word) => word[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()
        : "U";

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">

            <div className="mx-auto max-w-2xl">

                <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200">

                    {/* Header */}
                    <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-blue-900 px-6 py-8 sm:px-8">
                        <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
                            Account
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-white">
                            Edit Profile
                        </h1>

                        <p className="mt-2 max-w-lg text-sm leading-6 text-gray-300">
                            Update your personal information, phone number,
                            and profile picture.
                        </p>
                    </div>

                    <div className="p-6 sm:p-8">

                        {/* Profile Image */}
                        <div className="mb-8 flex flex-col items-center">

                            <div className="relative">

                                <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-blue-100 text-3xl font-bold text-blue-700 shadow-lg ring-1 ring-gray-200 sm:h-36 sm:w-36 sm:text-4xl">

                                    {previewImage ? (
                                        <img
                                            src={previewImage}
                                            alt={`${formData.name || "User"} profile`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        initials
                                    )}

                                </div>

                                {/* Camera Button */}
                                <button
                                    type="button"
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                    disabled={saving}
                                    className="absolute bottom-1 right-1 flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-lg text-white shadow-md transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    title="Change profile picture"
                                >
                                    📷
                                </button>

                            </div>

                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/jpg,image/png,image/webp,image/jfif"
                                onChange={handleImageChange}
                                className="hidden"
                            />

                            <p className="mt-4 text-center text-sm text-gray-500">
                                Upload a profile picture
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                JPG, PNG, JFIF or WebP · Maximum 5MB
                            </p>

                            {previewImage && (
                                <button
                                    type="button"
                                    onClick={removeImage}
                                    disabled={saving}
                                    className="mt-3 text-sm font-medium text-red-600 transition hover:text-red-700 disabled:opacity-50"
                                >
                                    Remove image
                                </button>
                            )}

                        </div>

                        {/* Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Full Name
                                </label>

                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter your full name"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="Enter your email"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label
                                    htmlFor="phone"
                                    className="mb-2 block text-sm font-semibold text-gray-700"
                                >
                                    Phone Number
                                </label>

                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+92 300 1234567"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />

                                <p className="mt-2 text-xs text-gray-400">
                                    Use a phone number where you can be
                                    contacted.
                                </p>
                            </div>

                            {/* Role */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Account Role
                                </label>

                                <input
                                    type="text"
                                    value={user?.role || "user"}
                                    disabled
                                    className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-100 px-4 py-3 capitalize text-gray-500"
                                />

                                <p className="mt-2 text-xs text-gray-400">
                                    Your account role cannot be changed here.
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

                                <Link
                                    to="/profile"
                                    className="rounded-xl border border-gray-300 px-6 py-3 text-center font-semibold text-gray-700 transition hover:bg-gray-50"
                                >
                                    Cancel
                                </Link>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {saving
                                        ? "Saving..."
                                        : "Save Changes"}
                                </button>

                            </div>

                        </form>

                    </div>
                </div>

            </div>
        </main>
    );
}

export default EditProfile;