import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  return (
    <div className="h-full w-full p-4 bg-white border-r overflow-y-auto">

      {/* Bootcamp Links */}
      {(location.pathname.startsWith("/bootcamp") ||
        location.pathname === "/createbootcamp" ||
        location.pathname === "/updatebootcamp") && (
        <ul className="space-y-3">
          <li>
            <Link
              to="/bootcamp"
              className={location.pathname === "/bootcamp" ? "font-bold text-blue-500" : ""}
            >
              Bootcamp Home
            </Link>
          </li>
          <li>
            <Link
              to="/createbootcamp"
              className={location.pathname === "/createbootcamp" ? "font-bold text-blue-500" : ""}
            >
              Create Bootcamp
            </Link>
          </li>
          <li>
            <Link
              to="/updatebootcamp"
              className={location.pathname === "/updatebootcamp" ? "font-bold text-blue-500" : ""}
            >
              Update Bootcamp
            </Link>
          </li>
        </ul>
      )}

      {/* Course Links */}
      {(location.pathname.startsWith("/course") ||
        location.pathname === "/createcourse" ||
        location.pathname === "/updatecourse") && (
        <ul className="space-y-3">
          <li>
            <Link
              to="/course"
              className={location.pathname === "/course" ? "font-bold text-blue-500" : ""}
            >
              Course Home
            </Link>
          </li>
          <li>
            <Link
              to="/updatecourse"
              className={location.pathname === "/updatecourse" ? "font-bold text-blue-500" : ""}
            >
              Update Course
            </Link>
          </li>
          <li>
            <Link
              to="/createcourse"
              className={location.pathname === "/createcourse" ? "font-bold text-blue-500" : ""}
            >
              Create Course
            </Link>
          </li>
        </ul>
      )}

    </div>
  );
};

export default Sidebar;
