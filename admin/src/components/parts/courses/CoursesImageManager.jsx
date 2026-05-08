// import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   AlertCircle,
//   Image as ImageIcon,
//   Loader2,
//   Plus,
//   RefreshCw,
//   Trash2,
//   Upload,
//   X,
// } from "lucide-react";
// import {
//   deleteCourseImage,
//   getCourseImages,
//   uploadCourseImages,
// } from "../services/courseImageApi";

// const normalizeImage = (image) => ({
//   url: image?.url || image?.secure_url || image?.imageUrl || "",
//   publicId: image?.publicId || image?.public_id || image?.id || "",
//   alt: image?.alt || image?.title || "Course image",
// });

// const CourseImageManager = ({ courseId, apiBaseUrl = "", onImagesChange }) => {
//   const fileInputRef = useRef(null);
//   const [images, setImages] = useState([]);
//   const [selectedFiles, setSelectedFiles] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [uploading, setUploading] = useState(false);
//   const [deletingId, setDeletingId] = useState("");
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [error, setError] = useState("");

//   const previews = useMemo(
//     () =>
//       selectedFiles.map((file) => ({
//         id: `${file.name}-${file.size}-${file.lastModified}`,
//         name: file.name,
//         url: URL.createObjectURL(file),
//       })),
//     [selectedFiles]
//   );

//   useEffect(() => {
//     return () => previews.forEach((preview) => URL.revokeObjectURL(preview.url));
//   }, [previews]);

//   const fetchImages = useCallback(
//     async (signal) => {
//       if (!courseId) return;

//       setLoading(true);
//       setError("");

//       try {
//         const nextImages = await getCourseImages({ courseId, apiBaseUrl, signal });
//         const normalizedImages = nextImages.map(normalizeImage).filter((image) => image.url);
//         setImages(normalizedImages);
//         onImagesChange?.(normalizedImages);
//       } catch (err) {
//         if (err.name !== "AbortError") setError(err.message);
//       } finally {
//         if (!signal?.aborted) setLoading(false);
//       }
//     },
//     [apiBaseUrl, courseId, onImagesChange]
//   );

//   useEffect(() => {
//     const controller = new AbortController();
//     fetchImages(controller.signal);
//     return () => controller.abort();
//   }, [fetchImages]);

//   const handlePickImages = () => {
//     fileInputRef.current?.click();
//   };

//   const handleFileChange = (event) => {
//     const files = Array.from(event.target.files || []).filter((file) =>
//       file.type.startsWith("image/")
//     );

//     setError("");
//     setSelectedFiles(files);
//     event.target.value = "";
//   };

//   const handleRemovePreview = (fileId) => {
//     setSelectedFiles((currentFiles) =>
//       currentFiles.filter((file) => `${file.name}-${file.size}-${file.lastModified}` !== fileId)
//     );
//   };

//   const handleUpload = async () => {
//     if (!selectedFiles.length || uploading) return;

//     setUploading(true);
//     setUploadProgress(0);
//     setError("");

//     try {
//       await uploadCourseImages({
//         courseId,
//         files: selectedFiles,
//         apiBaseUrl,
//         onProgress: setUploadProgress,
//       });

//       setSelectedFiles([]);
//       await fetchImages();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setUploading(false);
//       setUploadProgress(0);
//     }
//   };

//   const handleDelete = async (publicId) => {
//     if (!publicId || deletingId) return;

//     setDeletingId(publicId);
//     setError("");

//     try {
//       await deleteCourseImage({ courseId, publicId, apiBaseUrl });
//       await fetchImages();
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setDeletingId("");
//     }
//   };

//   return (
//     <div className="space-y-5 animate-in fade-in duration-300">
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div>
//           <h3 className="text-lg font-semibold text-gray-900 mb-1">Slide Images</h3>
//           <p className="text-sm text-gray-500 m-0">
//             Manage all slider images for this course.
//           </p>
//         </div>

//         <div className="flex items-center gap-2">
//           <button
//             type="button"
//             onClick={() => fetchImages()}
//             disabled={loading || uploading}
//             className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 transition-colors"
//             title="Refresh images"
//           >
//             <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
//           </button>

//           <button
//             type="button"
//             onClick={handlePickImages}
//             disabled={uploading}
//             className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
//           >
//             <Plus size={15} /> Add Images
//           </button>
//         </div>
//       </div>

//       <input
//         ref={fileInputRef}
//         type="file"
//         accept="image/*"
//         multiple
//         className="hidden"
//         onChange={handleFileChange}
//       />

//       {error && (
//         <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
//           <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
//           <p className="m-0">{error}</p>
//         </div>
//       )}

//       {selectedFiles.length > 0 && (
//         <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-4">
//           <div className="flex flex-wrap items-center justify-between gap-3">
//             <p className="text-sm font-medium text-gray-900 m-0">
//               Ready to upload: {selectedFiles.length} image{selectedFiles.length > 1 ? "s" : ""}
//             </p>
//             <button
//               type="button"
//               onClick={handleUpload}
//               disabled={uploading}
//               className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
//             >
//               {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
//               Upload
//             </button>
//           </div>

//           {uploading && (
//             <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
//               <div
//                 className="h-full rounded-full bg-blue-600 transition-all duration-200"
//                 style={{ width: `${uploadProgress}%` }}
//               />
//             </div>
//           )}

//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
//             {previews.map((preview) => (
//               <div
//                 key={preview.id}
//                 className="group relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-white"
//               >
//                 <img
//                   src={preview.url}
//                   alt={preview.name}
//                   className="h-full w-full object-cover"
//                   loading="lazy"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => handleRemovePreview(preview.id)}
//                   disabled={uploading}
//                   className="absolute right-2 top-2 w-7 h-7 flex items-center justify-center rounded-full bg-black/60 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-black transition-all disabled:opacity-40"
//                   title="Remove preview"
//                 >
//                   <X size={14} />
//                 </button>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       <div className="min-h-64 rounded-xl border border-gray-200 bg-white p-4">
//         {loading ? (
//           <div className="h-56 flex flex-col items-center justify-center text-gray-400">
//             <Loader2 size={28} className="animate-spin mb-3" />
//             <p className="text-sm m-0">Loading images...</p>
//           </div>
//         ) : images.length === 0 ? (
//           <div className="h-56 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-center px-4">
//             <ImageIcon size={34} className="text-gray-300 mb-3" />
//             <p className="text-sm font-medium text-gray-600 m-0">No slide images yet</p>
//             <p className="text-xs text-gray-400 mt-1 m-0">Add images to show them in this section.</p>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
//             {images.map((image) => (
//               <div
//                 key={image.publicId || image.url}
//                 className="group relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm"
//               >
//                 <img
//                   src={image.url}
//                   alt={image.alt}
//                   className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
//                   loading="lazy"
//                 />
//                 <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
//                 <button
//                   type="button"
//                   onClick={() => handleDelete(image.publicId)}
//                   disabled={deletingId === image.publicId}
//                   className="absolute right-2 top-2 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-600 transition-all disabled:opacity-50"
//                   title="Delete image"
//                 >
//                   {deletingId === image.publicId ? (
//                     <Loader2 size={15} className="animate-spin" />
//                   ) : (
//                     <Trash2 size={15} />
//                   )}
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CourseImageManager;




















































import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Image as ImageIcon,
  Loader2,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import api from "../../../services/api.js";

const normalizeImage = (image) => ({
  url: image?.url || image?.secure_url || image?.imageUrl || "",
  publicId: image?.publicId || image?.public_id || image?.id || "",
  alt: image?.alt || image?.title || "Course image",
});

const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") =>
  error?.response?.data?.message || error?.response?.data?.error || error?.message || fallback;

const getCourseImages = async (courseId, signal) => {
  const { data } = await api.get(`/api/courses/${courseId}/images`, { signal });
  return data.images || data.otherImage || [];
};

const uploadCourseImages = async ({ courseId, files, onProgress }) => {
  const formData = new FormData();
  formData.append("courseId", courseId);
  files.forEach((file) => formData.append("images", file));

  const { data } = await api.post("/api/courses/images", formData, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (event) => {
      if (!event.total || !onProgress) return;
      onProgress(Math.round((event.loaded * 100) / event.total));
    },
  });

  return data;
};

const deleteCourseImage = async ({ courseId, publicId }) => {
  const { data } = await api.delete("/api/courses/images", {
    data: { courseId, publicId },
  });

  return data;
};

const CourseImageManager = ({ courseId }) => {
  const fileInputRef = useRef(null);
  const [images, setImages] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState("");

  const previews = useMemo(
    () =>
      selectedFiles.map((file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}`,
        name: file.name,
        url: URL.createObjectURL(file),
      })),
    [selectedFiles]
  );

  useEffect(() => {
    return () => previews.forEach((preview) => URL.revokeObjectURL(preview.url));
  }, [previews]);

  const fetchImages = useCallback(
    async (signal) => {
      if (!courseId) return;

      setLoading(true);
      setError("");

      try {
        const nextImages = await getCourseImages(courseId, signal);
        const normalizedImages = nextImages.map(normalizeImage).filter((image) => image.url);
        setImages(normalizedImages);
      } catch (err) {
        if (err.name !== "CanceledError" && err.name !== "AbortError") {
          setError(getErrorMessage(err));
        }
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [courseId]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchImages(controller.signal);
    return () => controller.abort();
  }, [fetchImages]);

  const handlePickImages = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files || []).filter((file) =>
      file.type.startsWith("image/")
    );

    setError("");
    setSelectedFiles(files);
    event.target.value = "";
  };

  const handleRemovePreview = (fileId) => {
    setSelectedFiles((currentFiles) =>
      currentFiles.filter((file) => `${file.name}-${file.size}-${file.lastModified}` !== fileId)
    );
  };

  const handleUpload = async () => {
    if (!selectedFiles.length || uploading) return;

    setUploading(true);
    setUploadProgress(0);
    setError("");

    try {
      await uploadCourseImages({
        courseId,
        files: selectedFiles,
        onProgress: setUploadProgress,
      });

      setSelectedFiles([]);
      await fetchImages();
    } catch (err) {
      setError(getErrorMessage(err, "Image upload failed."));
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (publicId) => {
    if (!publicId || deletingId) return;

    setDeletingId(publicId);
    setError("");

    try {
      await deleteCourseImage({ courseId, publicId });
      await fetchImages();
    } catch (err) {
      setError(getErrorMessage(err, "Image delete failed."));
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Slide Images</h3>
          <p className="text-sm text-gray-500 m-0">
            Manage all slider images for this course.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchImages()}
            disabled={loading || uploading}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 hover:text-gray-900 hover:bg-gray-50 disabled:opacity-50 transition-colors"
            title="Refresh images"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>

          <button
            type="button"
            onClick={handlePickImages}
            disabled={uploading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-700 disabled:opacity-50 transition-colors"
          >
            <Plus size={15} /> Add Images
          </button>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />

      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
          <p className="m-0">{error}</p>
        </div>
      )}

      {selectedFiles.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-gray-900 m-0">
              Ready to upload: {selectedFiles.length} image{selectedFiles.length > 1 ? "s" : ""}
            </p>
            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
              Upload
            </button>
          </div>

          {uploading && (
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-200"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {previews.map((preview) => (
              <div
                key={preview.id}
                className="group relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <img
                  src={preview.url}
                  alt={preview.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <button
                  type="button"
                  onClick={() => handleRemovePreview(preview.id)}
                  disabled={uploading}
                  className="absolute right-2 top-2 w-7 h-7 flex items-center justify-center rounded-full bg-black/60 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-black transition-all disabled:opacity-40"
                  title="Remove preview"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="min-h-64 rounded-xl border border-gray-200 bg-white p-4">
        {loading ? (
          <div className="h-56 flex flex-col items-center justify-center text-gray-400">
            <Loader2 size={28} className="animate-spin mb-3" />
            <p className="text-sm m-0">Loading images...</p>
          </div>
        ) : images.length === 0 ? (
          <div className="h-56 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center bg-gray-50 text-center px-4">
            <ImageIcon size={34} className="text-gray-300 mb-3" />
            <p className="text-sm font-medium text-gray-600 m-0">No slide images yet</p>
            <p className="text-xs text-gray-400 mt-1 m-0">Add images to show them in this section.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {images.map((image) => (
              <div
                key={image.publicId || image.url}
                className="group relative aspect-video overflow-hidden rounded-xl border border-gray-200 bg-gray-100 shadow-sm"
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <button
                  type="button"
                  onClick={() => handleDelete(image.publicId)}
                  disabled={deletingId === image.publicId}
                  className="absolute right-2 top-2 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 text-white opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-600 transition-all disabled:opacity-50"
                  title="Delete image"
                >
                  {deletingId === image.publicId ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <Trash2 size={15} />
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseImageManager;
