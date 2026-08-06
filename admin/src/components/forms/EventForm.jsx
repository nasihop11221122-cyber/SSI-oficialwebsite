import { useState, useEffect } from "react";
import { Button } from "../common/Button";
import api from "../../services/api.js";
import toast from "react-hot-toast";
import { Spinner } from "../common/Spinner.jsx";
import { Image as ImageIcon, Plus, X } from "lucide-react";
import ImageCropper from "../common/ImageCropper.jsx";

const defaultForm = {
    title: "",
    description: "",
    date: "",
    time: "",
    location: "",
    thumbnail: null,
    gallery: [null],
};

const inputCls =
    "w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10";

const textareaCls =
    "w-full resize-none rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-900/10";

const getImagePreview = (image) => {
    if (typeof image === "string") return image;
    return image?.url || null;
};

const getImageMetaValue = (image) => {
    if (image instanceof File) return "";
    if (typeof image === "string") return image;
    return image?.url || "";
};

const getCroppedFile = (result) => (Array.isArray(result) ? result[0] : result);

export const EventForm = ({ mode, initialData, closeModal, refreshEvents }) => {
    const [preview, setPreview] = useState(null);
    const [previewSaved, setPreviewSaved] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(defaultForm);
    const [galleryPreviews, setGalleryPreviews] = useState([null]);

    useEffect(() => {
        try {
            if (mode === "edit" && initialData) {
                const normalizedGallery =
                    Array.isArray(initialData?.gallery) && initialData.gallery.length > 0
                        ? initialData.gallery
                        : [null];

                setFormData({
                    ...defaultForm,
                    ...initialData,
                    gallery: normalizedGallery,
                });

                setPreview(getImagePreview(initialData?.thumbnail));
                setPreviewSaved(Boolean(getImagePreview(initialData?.thumbnail)));
                setGalleryPreviews(normalizedGallery.map((img) => getImagePreview(img)));
            } else {
                setFormData(defaultForm);
                setPreview(null);
                setPreviewSaved(false);
                setGalleryPreviews([null]);
            }
        } catch (err) {
            toast.error(err?.message || "Failed to load event data");
        }
    }, [mode, initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((p) => ({ ...p, [name]: value }));
    };

    const handleThumbnailCrop = (result) => {
        const file = getCroppedFile(result);
        if (!file) return;

        if (preview && !previewSaved) URL.revokeObjectURL(preview);

        setFormData((p) => ({ ...p, thumbnail: file }));
        setPreview(URL.createObjectURL(file));
        setPreviewSaved(false);
    };

    const handleGalleryImageChange = (imgIdx, result) => {
        const file = getCroppedFile(result);
        if (!file) return;

        setFormData((p) => {
            const gallery = [...(p?.gallery || [])];
            gallery[imgIdx] = file;
            return { ...p, gallery };
        });

        setGalleryPreviews((p) => {
            const updated = [...p];
            updated[imgIdx] = URL.createObjectURL(file);
            return updated;
        });
    };

    const addGalleryImage = () => {
        setFormData((p) => ({ ...p, gallery: [...(p?.gallery || []), null] }));
        setGalleryPreviews((p) => [...p, null]);
    };

    const removeGalleryImage = (imgIdx) => {
        setFormData((p) => ({
            ...p,
            gallery: (p?.gallery || []).filter((_, i) => i !== imgIdx),
        }));
        setGalleryPreviews((p) => p.filter((_, i) => i !== imgIdx));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const dataToSend = new FormData();
            dataToSend.append("title", formData?.title || "");
            dataToSend.append("description", formData?.description || "");
            dataToSend.append("date", formData?.date || "");
            dataToSend.append("time", formData?.time || "");
            dataToSend.append("location", formData?.location || "");

            if (formData?.thumbnail instanceof File) {
                dataToSend.append("thumbnail", formData.thumbnail);
            }

            const galleryMeta = (formData?.gallery || []).map(getImageMetaValue);
            dataToSend.append("gallery", JSON.stringify(galleryMeta));

            (formData?.gallery || []).forEach((img, imgIdx) => {
                if (img instanceof File) {
                    dataToSend.append(`galleryImage_${imgIdx}`, img);
                }
            });

            if (mode === "create") {
                const res = await api.post("/events", dataToSend);
                toast.success(res?.data?.msg || "Event created");
            } else {
                const res = await api.put(`/events/${initialData?._id}`, dataToSend);
                toast.success(res?.data?.msg || "Event updated");
            }

            refreshEvents?.();
            closeModal?.();
        } catch (err) {
            toast.error(err?.response?.data?.message || err?.message || "Failed to save event");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="h-full overflow-y-auto max-h-[80vh]">
            <div className="space-y-5">
                {/* ── Cover Image ── */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                    <div className="flex flex-col items-center gap-4">
                        <ImageCropper
                            accept="image/*"
                            aspectRatio={2}
                            cropShape="rect"
                            showPreview={false}
                            onChange={handleThumbnailCrop}
                        >
                            <div className="group relative cursor-pointer">
                                <div className="flex h-32 w-64 items-center justify-center overflow-visible rounded-xl border border-dashed border-gray-300 bg-white transition group-hover:border-gray-900">
                                    {preview ? (
                                        <img src={preview} alt="Preview" className="h-full w-full object-cover" />
                                    ) : (
                                        <ImageIcon size={24} className="text-gray-300" />
                                    )}
                                </div>
                                <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-white shadow-sm">
                                    <Plus size={14} />
                                </span>
                            </div>
                        </ImageCropper>
                        <div className="text-center">
                            <p className="text-sm font-medium text-gray-900">Cover Image</p>
                            <p className="mt-1 text-xs text-gray-500">This shows on the event card and listing.</p>
                        </div>
                    </div>
                </div>

                {/* ── Title ── */}
                <input
                    type="text"
                    name="title"
                    placeholder="Event Title"
                    value={formData?.title || ""}
                    onChange={handleChange}
                    required
                    className={inputCls}
                />

                {/* ── Description ── */}
                <textarea
                    name="description"
                    placeholder="Event Description"
                    rows={3}
                    value={formData?.description || ""}
                    onChange={handleChange}
                    required
                    className={textareaCls}
                />

                {/* ── Date & Time ── */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                        type="date"
                        name="date"
                        value={formData?.date || ""}
                        onChange={handleChange}
                        required
                        className={inputCls}
                    />
                    <input
                        type="time"
                        name="time"
                        value={formData?.time || ""}
                        onChange={handleChange}
                        required
                        className={inputCls}
                    />
                </div>

                {/* ── Location ── */}
                <input
                    type="text"
                    name="location"
                    placeholder="Location / Venue"
                    value={formData?.location || ""}
                    onChange={handleChange}
                    required
                    className={inputCls}
                />

                {/* ── Gallery Images ── */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                            Gallery Pictures
                        </span>
                        <button
                            type="button"
                            onClick={addGalleryImage}
                            className="inline-flex items-center gap-1 text-xs font-medium text-gray-900 hover:underline"
                        >
                            <Plus size={12} /> Add Image
                        </button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {(formData?.gallery || []).map((_, imgIdx) => {
                            const previewUrl = galleryPreviews?.[imgIdx] || null;
                            return (
                                <div key={imgIdx} className="relative group">
                                    <ImageCropper
                                        accept="image/*"
                                        aspectRatio={2}
                                        cropShape="rect"
                                        showPreview={false}
                                        onChange={(result) => handleGalleryImageChange(imgIdx, result)}
                                    >
                                        <div className="cursor-pointer">
                                            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border border-dashed border-gray-300 bg-white transition group-hover:border-gray-900">
                                                {previewUrl ? (
                                                    <img
                                                        src={previewUrl}
                                                        alt={`gallery-${imgIdx}`}
                                                        className="h-full w-full rounded-lg object-cover"
                                                    />
                                                ) : (
                                                    <ImageIcon size={20} className="text-gray-300" />
                                                )}
                                            </div>
                                            <span className="absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-white shadow-sm">
                                                <Plus size={11} />
                                            </span>
                                        </div>
                                    </ImageCropper>
                                    {(formData?.gallery?.length || 0) > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeGalleryImage(imgIdx)}
                                            className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-white opacity-0 transition group-hover:opacity-100"
                                        >
                                            <X size={11} />
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* ── Submit ── */}
                <Button
                    type="submit"
                    className="mt-1 w-full rounded-lg bg-gray-900 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700 disabled:opacity-60"
                    child={
                        loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <Spinner size={4} color="white" />
                                {mode === "create" ? "Creating..." : "Updating..."}
                            </span>
                        ) : mode === "create" ? (
                            "Create Event"
                        ) : (
                            "Edit Event"
                        )
                    }
                    title={mode === "create" ? "Creating Event" : "Editing Event"}
                />
            </div>
        </form>
    );
};