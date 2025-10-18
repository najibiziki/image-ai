import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Import pages
import Layout from "./pages/Layout";
import GenerateImage from "./pages/GenerateImage";
import LifestyleShot from "./pages/LifestyleShot";
import GenerativeFill from "./pages/GenerativeFill";
import EraseElement from "./pages/EraseElement";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import AddShadow from "./components/AddShadow";
import PackshotCreator from "./components/PcackShot";
// Create the routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // This wraps all the child routes
    children: [
      { index: true, element: <GenerateImage /> }, // index route for "/"
      { path: "generate-image", element: <GenerateImage /> },
      { path: "lifestyle-shot", element: <LifestyleShot /> },
      { path: "generative-fill", element: <GenerativeFill /> },
      { path: "erase-element", element: <EraseElement /> },
      { path: "/terms", element: <Terms /> },
      { path: "/privacy", element: <Privacy /> },
      { path: "/add-shadow/:img", element: <AddShadow /> },
      { path: "/pack/:img", element: <PackshotCreator /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
