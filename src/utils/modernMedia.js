export const getInstructorKey = (item = {}) =>
  (item?.instructor_email || item?.instructor_name || "mentor")
    .trim()
    .toLowerCase();

export const getClassKey = (item = {}) =>
  String(item?._id || item?.class_name || "").trim().toLowerCase();

// Reads real MongoDB field `enrolled_class` (fallback to `enrolled_student` if present)
export const getEnrolledCount = (item = {}) =>
  Number(item?.enrolled_class ?? item?.enrolled_student) || 0;

export const buildMediaMaps = () => ({
  classPhotoMap: new Map(),
  instructorPhotoMap: new Map(),
});

// 100% dynamic image URLs straight from MongoDB
export const resolveClassPhoto = (item = {}) => item?.class_image || "";
export const resolveInstructorPhoto = (item = {}) => item?.instructor_image || "";