import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Landing from "../components/Landing";
import Signin from "../components/Signin";
import Signup from "../components/Signup";
import BootcampLayout from "../components/BootcampLayout";
import Course from "../components/Course";
import CreateCourse from "../components/CreateCourse";
import UpdateCourse from "../components/UpdateCourse";
import { CourseProvider } from "../context/CourseContext";
import Bootcamp from "../components/Bootcamp";
import CreateBootcamp from "../components/CreateBootCamp";
import UpdateBootCamp from "../components/UpdateBootCamp";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Landing /> },
      { path: "Signin", element: <Signin /> },
      { path: "Signup", element: <Signup /> },
    ],
  },
  {
    path: "/",
    element: (
      <CourseProvider>
        <BootcampLayout />
      </CourseProvider>
    ),
    children: [
       { path: "bootcamp", element: <Bootcamp /> },
      { path: "course", element: <Course /> },
      { path: "createcourse", element: <CreateCourse /> },
      { path: "updatecourse", element: <UpdateCourse /> },
      { path: "createbootcamp", element: <CreateBootcamp /> },
      { path: "updatebootcamp", element: <UpdateBootCamp /> },
    ],
  },
]);

export default routes;
