import React, { useContext } from "react";
import { CourseContext } from "../context/CourseContext";

const Course = () => {
  const { courses } = useContext(CourseContext);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Course Home</h1>

      {courses.length === 0 ? (
        <p className="text-gray-500">No courses available. Create one to get started!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map((course, index) => (
            <div key={index} className="bg-white p-4 shadow rounded">
              <h2 className="text-xl font-semibold text-blue-600">{course.title}</h2>
              <p className="text-gray-700 mb-2">{course.description}</p>
              <p className="text-sm text-gray-500">Duration: {course.duration}</p>
              <p className="text-sm text-gray-500">Price: ₹{course.price}</p>
              <img
                src={course.imageUrl}
                alt="Course"
                className="mt-2 w-full h-24 object-cover rounded"
              />
              <p className="text-sm mt-2">Level: {course.level}</p>
              <p className="text-sm">Scholarship: {course.scholarship}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Course;
