// Layout.jsx
import { Outlet, Link } from "react-router-dom";
import Head from "../components/Head";
import Footer from "../components/Fotter";
export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Head />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
