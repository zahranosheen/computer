"use client";

export default function Home() {
  return (
    <div className="text-center p-10">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">
        Welcome to Computer Learning Hub
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Learn Computer Basics, Programming, and Advanced Skills Online.
        Step by step guidance for students and beginners.
      </p>
      <img
        src="computer.jpg"
        alt="Computer Learning"
        className="rounded-lg shadow-lg mx-auto w-[60/60] h-60"
      />
    </div>
  );
}