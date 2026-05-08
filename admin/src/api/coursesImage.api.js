const defaultHeaders = {
    Accept: "application/json",
};

const parseJsonResponse = async (response) => {
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data?.message || data?.error || "Something went wrong. Please try again.");
    }

    return data;
};

export const getCourseImages = async ({ courseId, apiBaseUrl = "", signal }) => {
    if (!courseId) throw new Error("Course id is required.");

    const response = await fetch(`${apiBaseUrl}/api/courses/${courseId}/images`, {
        method: "GET",
        headers: defaultHeaders,
        signal,
    });

    const data = await parseJsonResponse(response);
    return data.images || data.otherImage || [];
};

export const deleteCourseImage = async ({ courseId, publicId, apiBaseUrl = "", signal }) => {
    if (!courseId) throw new Error("Course id is required.");
    if (!publicId) throw new Error("Image public id is required.");

    const response = await fetch(`${apiBaseUrl}/api/courses/images`, {
        method: "DELETE",
        headers: {
            ...defaultHeaders,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ courseId, publicId }),
        signal,
    });

    return parseJsonResponse(response);
};

export const uploadCourseImages = ({ courseId, files, apiBaseUrl = "", onProgress }) => {
    if (!courseId) return Promise.reject(new Error("Course id is required."));
    if (!files?.length) return Promise.reject(new Error("Please select at least one image."));

    const formData = new FormData();
    formData.append("courseId", courseId);
    files.forEach((file) => formData.append("images", file));

    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest();

        request.upload.onprogress = (event) => {
            if (!event.lengthComputable || !onProgress) return;
            onProgress(Math.round((event.loaded / event.total) * 100));
        };

        request.onload = () => {
            let data = {};

            try {
                data = JSON.parse(request.responseText || "{}");
            } catch {
                data = {};
            }

            if (request.status >= 200 && request.status < 300) {
                resolve(data);
                return;
            }

            reject(new Error(data?.message || data?.error || "Image upload failed."));
        };

        request.onerror = () => reject(new Error("Network error while uploading images."));
        request.open("POST", `${apiBaseUrl}/api/courses/images`);
        request.setRequestHeader("Accept", "application/json");
        request.send(formData);
    });
};
