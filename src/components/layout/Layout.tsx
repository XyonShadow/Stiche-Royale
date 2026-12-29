import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ChatWidget from "../ChatWidget";

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />

      <main className="flex-1 pt-9">
        <Outlet />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}