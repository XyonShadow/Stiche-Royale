import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="py-8 text-center">
      <p>&copy; {new Date().getFullYear()} Stiche Royale</p>

      <nav className="mt-4 flex justify-center gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </footer>
  );
}