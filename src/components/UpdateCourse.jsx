import React, { useState } from 'react'

const UpdateCourse = () => {
 const [courseName, setCourseName] = useState('Java');
  const [description, setDescription] = useState('adsvf');
  const [duration, setDuration] = useState('5weeks');
  const [price, setPrice] = useState('23434');
  const [imageUrl, setImageUrl] = useState('http://dummyimage.com/216x10');
  const [level, setLevel] = useState('Beginner');
  const [scholarship, setScholarship] = useState('No');

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedCourse = {
      courseName,
      description,
      duration,
      price,
      imageUrl,
      level,
      scholarship,
    };
    console.log('Updated Course:', updatedCourse);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white shadow-md rounded-md space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Update Course</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700">Course Name</label>
        <input
          type="text"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-yellow-400 focus:border-yellow-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-yellow-400 focus:border-yellow-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Duration</label>
        <input
          type="text"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-yellow-400 focus:border-yellow-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Price</label>
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-yellow-400 focus:border-yellow-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Image URL</label>
        <input
          type="text"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-yellow-400 focus:border-yellow-400"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Level</label>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2 focus:ring-yellow-400 focus:border-yellow-400"
        >
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div>
        <span className="block text-sm font-medium text-gray-700 mb-1">Scholarship Available</span>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="Yes"
              checked={scholarship === 'Yes'}
              onChange={(e) => setScholarship(e.target.value)}
              className="mr-2"
            />
            Yes
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="No"
              checked={scholarship === 'No'}
              onChange={(e) => setScholarship(e.target.value)}
              className="mr-2"
            />
            No
          </label>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-4 rounded-md transition duration-200"
      >
        Update Course
      </button>
    </form>
  );
}

export default UpdateCourse