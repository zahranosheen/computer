"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Computer Learning Hub</h1>
        <ul className="flex space-x-6 font-medium">
          <li>
            <Link href="/" className="hover:text-yellow-300">Home</Link>
          </li>
          <li>
            <Link href="/courses" className="hover:text-yellow-300">Courses</Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-yellow-300">About</Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-yellow-300">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}