"use client";

import { useEffect, useState } from "react";
import { Book, Users, ArrowRightLeft, CheckCircle2 } from "lucide-react";

interface DashboardStats {
  totalBooks: number;
  availableBooks: number;
  issuedBooks: number;
  totalStudents: number;
  recentActivity: any[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/dashboard");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-200 border-t-blue-600 dark:border-zinc-800 dark:border-t-blue-500"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Total Books",
      value: stats?.totalBooks || 0,
      icon: Book,
      color: "text-blue-600 dark:text-blue-500",
      bg: "bg-blue-100 dark:bg-blue-500/10",
    },
    {
      title: "Available Books",
      value: stats?.availableBooks || 0,
      icon: CheckCircle2,
      color: "text-emerald-600 dark:text-emerald-500",
      bg: "bg-emerald-100 dark:bg-emerald-500/10",
    },
    {
      title: "Issued Books",
      value: stats?.issuedBooks || 0,
      icon: ArrowRightLeft,
      color: "text-amber-600 dark:text-amber-500",
      bg: "bg-amber-100 dark:bg-amber-500/10",
    },
    {
      title: "Total Students",
      value: stats?.totalStudents || 0,
      icon: Users,
      color: "text-purple-600 dark:text-purple-500",
      bg: "bg-purple-100 dark:bg-purple-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Dashboard Overview</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mt-1">Welcome back. Here's what's happening in your library today.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, i) => (
          <div key={i} className="flex items-center gap-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
            <div className={`flex h-12 w-12 items-center justify-center rounded-full ${stat.bg} ${stat.color}`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.title}</p>
              <p className="text-2xl font-semibold text-zinc-900 dark:text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm overflow-hidden">
          <div className="border-b border-zinc-200 dark:border-zinc-800 px-6 py-4">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-white">Recent Activity</h3>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {stats?.recentActivity && stats.recentActivity.length > 0 ? (
              stats.recentActivity.map((activity, i) => (
                <div key={i} className="px-6 py-4 flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                  <div className="flex flex-col">
                    <p className="text-sm font-medium text-zinc-900 dark:text-white">
                      {activity.studentId?.name || "Unknown"} {activity.status === "issued" ? "borrowed" : "returned"} {activity.bookId?.bookName || "Unknown"}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {new Date(activity.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                    activity.status === "issued" 
                      ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-500 ring-1 ring-inset ring-amber-600/20"
                      : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-500 ring-1 ring-inset ring-emerald-600/20"
                  }`}>
                    {activity.status === "issued" ? "Issued" : "Returned"}
                  </span>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
                No recent activity
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
