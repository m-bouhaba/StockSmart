'use client';

export default function Header({ title }) {
  return (
    <header className="h-16 bg-white border-b flex items-center px-6">
      <h1 className="text-xl font-bold text-gray-800">
        {title}
      </h1>
    </header>
  );
}
