import Link from 'next/link';
import { BookOpen } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="flex-grow flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-blue-600/10 p-4 rounded-full mb-6 text-blue-600 dark:text-blue-500">
          <BookOpen className="h-12 w-12" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-4">
          GPC Itarsi Library Management System
        </h1>
        <p className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mb-8">
          Welcome to the official online Library Management System for Government Polytechnic College (GPC) Itarsi. 
          Streamlining book issues, returns, and student resource management for a better educational experience.
        </p>
        <div className="flex gap-4">
          <Link 
            href="/login" 
            className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
          >
            Admin Login
          </Link>
        </div>
      </main>
      
      <footer className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        <p>&copy; {new Date().getFullYear()} Government Polytechnic College Itarsi. All rights reserved.</p>
        <p className="mt-1">Designed for GPC Itarsi Library.</p>
      </footer>
    </div>
  );
}
