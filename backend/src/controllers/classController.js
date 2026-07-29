export const getCourseClasses = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await getCourseByIdFunction(courseId);

    if (!course) {
      return sendErrorClasses(res, 404, "Course not found.");
    }

    return res.status(200).json({
      success: true,
      classes: course.classes || [],
    });
  } catch (error) {
    return sendErrorClasses(res, 500, error.message || "Failed to fetch classes.");
  }
};

export const createCourseClass = async (req, res) => {
  try {
    const { courseId, title, startTime, endTime, status, comingSoonDate } = req.body;

    if (!title?.trim() || !startTime?.trim() || !endTime?.trim()) {
      return sendErrorClasses(res, 400, "Title, start time and end time are required.");
    }

    const course = await getCourseByIdFunction(courseId);

    if (!course) {
      return sendErrorClasses(res, 404, "Course not found.");
    }

    course.classes.push({
      title: title.trim(),
      startTime: startTime.trim(),
      endTime: endTime.trim(),
      status: status || "active",
      comingSoonDate: status === "coming_soon" ? comingSoonDate : undefined,
    });

    await course.save();

    return res.status(201).json({
      success: true,
      message: "Class created successfully.",
      classes: course.classes,
    });
  } catch (error) {
    return sendErrorClasses(res, 500, error.message || "Failed to create class.");
  }
};

export const updateCourseClass = async (req, res) => {
  try {
    const { classId } = req.params;
    const { courseId, title, startTime, endTime, status, comingSoonDate } = req.body;

    if (!title?.trim() || !startTime?.trim() || !endTime?.trim()) {
      return sendErrorClasses(res, 400, "Title, start time and end time are required.");
    }

    const course = await getCourseByIdFunction(courseId);

    if (!course) {
      return sendErrorClasses(res, 404, "Course not found.");
    }

    const classItem = course.classes.id(classId);

    if (!classItem) {
      return sendErrorClasses(res, 404, "Class not found.");
    }

    classItem.title = title.trim();
    classItem.startTime = startTime.trim();
    classItem.endTime = endTime.trim();
    classItem.status = status || "active";
    classItem.comingSoonDate = status === "coming_soon" ? comingSoonDate : undefined;

    await course.save();

    return res.status(200).json({
      success: true,
      message: "Class updated successfully.",
      classes: course.classes,
    });
  } catch (error) {
    return sendErrorClasses(res, 500, error.message || "Failed to update class.");
  }
};

export const deleteCourseClass = async (req, res) => {
  try {
    const { classId } = req.params;
    const { courseId } = req.body;
    const course = await getCourseByIdFunction(courseId);

    if (!course) {
      return sendErrorClasses(res, 404, "Course not found.");
    }

    const classItem = course.classes.id(classId);

    if (!classItem) {
      return sendErrorClasses(res, 404, "Class not found.");
    }

    classItem.deleteOne();
    await course.save();

    return res.status(200).json({
      success: true,
      message: "Class deleted successfully.",
      classes: course.classes,
    });
  } catch (error) {
    return sendErrorClasses(res, 500, error.message || "Failed to delete class.");
  }
};