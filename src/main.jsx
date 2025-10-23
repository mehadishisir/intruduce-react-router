import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./app.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Root from "./components/root/Root.jsx";
import Home from "./components/root/Home/Home.jsx";
import Settings from "./components/settings/Settings.jsx";
import Mobiles from "./components/mobiles/Mobiles.jsx";
import Laptops from "./components/laptops/Laptops.jsx";
import Users from "./components/users/Users.jsx";
import UserDetails from "./components/userDetails/UserDetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "settings", Component: Settings },
      { path: "mobiles", Component: Mobiles },
      { path: "laptops", Component: Laptops },
      {
        path: "users",
        loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
        Component: Users,
      },
      {
        path: "users/:usersId",
        loader: ({ params }) =>
          fetch(`https://jsonplaceholder.typicode.com/users/${params.usersId}`),

        Component: UserDetails,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
