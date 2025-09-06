import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const BootcampLayout = () => {
  return (
   <div className="h-screen flex flex-col">
  {/* Navbar */}
  <div className="h-[50px] border-b">
    <Navbar />
  </div>

  {/* Sidebar + Content */}
  <div className="flex flex-1">
    <div className="w-[250px] border-r">
      <Sidebar />
    </div>

    <div className="flex-1 p-4 bg-gray-50 overflow-y-auto min-h-full">
      <Outlet />
    </div>
  </div>
</div>
  );
};

export default BootcampLayout;
