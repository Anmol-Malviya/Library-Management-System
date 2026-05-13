"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Book, 
  Users, 
  ArrowRightLeft,
  Settings
} from "lucide-react";

export function Sidebar() {
  const pathname = usePathname();

  const links = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { name: "Books", href: "/dashboard/books", icon: Book },
    { name: "Students", href: "/dashboard/students", icon: Users },
    { name: "Issue/Return", href: "/dashboard/issues", icon: ArrowRightLeft },
  ];

  return (
    <div className="flex h-full w-64 flex-col border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div className="flex h-16 items-center border-b border-zinc-200 dark:border-zinc-800 px-6">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-blue-600 dark:text-blue-500">
          <Book className="h-6 w-6" />
          <span>LibSys</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-600/10 dark:text-blue-500"
                  : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/50"
              }`}
            >
              <Icon className="h-5 w-5" />
              {link.name}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-zinc-200 dark:border-zinc-800 p-4">
        <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
          <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center">
            A
          </div>
          <div>
            <p className="text-sm font-medium">Admin User</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">admin@libsys.edu</p>
          </div>
        </div>
      </div>
    </div>
  );
}
