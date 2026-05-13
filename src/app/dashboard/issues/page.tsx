"use client";

import { useState, useEffect } from "react";
import { Plus, ArrowRightLeft, Search } from "lucide-react";
import toast from "react-hot-toast";
import { Modal } from "@/components/Modal";

interface IssueRecord {
  _id: string;
  studentId: { _id: string; name: string; enrollmentNumber: string };
  bookId: { _id: string; bookName: string };
  issueDate: string;
  dueDate: string;
  returnDate: string | null;
  status: "issued" | "returned";
  finePaid: number;
}

export default function IssuesPage() {
  const [issues, setIssues] = useState<IssueRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  
  // Data for selectors
  const [students, setStudents] = useState<{_id: string, name: string, enrollmentNumber: string}[]>([]);
  const [books, setBooks] = useState<{_id: string, bookName: string, availableQuantity: number}[]>([]);

  const [formData, setFormData] = useState({
    studentId: "",
    bookId: "",
    dueDate: "",
  });

  const fetchIssues = async () => {
    try {
      const res = await fetch(`/api/issues?search=${search}`);
      if (res.ok) {
        const data = await res.json();
        setIssues(data);
      }
    } catch (error) {
      toast.error("Failed to fetch issues");
    } finally {
      setLoading(false);
    }
  };

  const fetchFormOptions = async () => {
    try {
      const [studentsRes, booksRes] = await Promise.all([
        fetch("/api/students"),
        fetch("/api/books")
      ]);
      if (studentsRes.ok && booksRes.ok) {
        setStudents(await studentsRes.json());
        setBooks(await booksRes.json());
      }
    } catch (error) {
      toast.error("Failed to fetch form options");
    }
  };

  useEffect(() => {
    fetchIssues();
  }, [search]);

  const handleIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/issues", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        toast.success("Book issued successfully");
        setIsModalOpen(false);
        fetchIssues();
      } else {
        const data = await res.json();
        toast.error(data.error || "Something went wrong");
      }
    } catch (error) {
      toast.error("Failed to issue book");
    }
  };

  const handleReturn = async (id: string) => {
    if (!confirm("Are you sure you want to mark this book as returned?")) return;
    try {
      const res = await fetch(`/api/issues/${id}/return`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        toast.success(`Book returned. Fine: ₹${data.finePaid}`);
        fetchIssues();
      } else {
        const data = await res.json();
        toast.error(data.error || "Failed to return book");
      }
    } catch (error) {
      toast.error("Failed to return book");
    }
  };

  const openIssueModal = () => {
    const defaultDueDate = new Date();
    defaultDueDate.setDate(defaultDueDate.getDate() + 14); // Default 14 days
    
    setFormData({
      studentId: "",
      bookId: "",
      dueDate: defaultDueDate.toISOString().split("T")[0],
    });
    fetchFormOptions();
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">Issue / Return Books</h2>
          <p className="text-zinc-500 dark:text-zinc-400 mt-1">Manage book borrowing and returning records.</p>
        </div>
        <button
          onClick={openIssueModal}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Plus className="h-4 w-4" />
          Issue Book
        </button>
      </div>

      <div className="flex items-center gap-4 bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-5 w-5 text-zinc-400" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full rounded-md border-0 py-2 pl-10 pr-3 text-zinc-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
            placeholder="Search by student name, enrollment, or book name..."
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
            <thead className="bg-zinc-50 dark:bg-zinc-800/50">
              <tr>
                <th scope="col" className="py-3.5 pl-6 pr-3 text-left text-sm font-semibold text-zinc-900 dark:text-white">Student</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-zinc-900 dark:text-white">Book</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-zinc-900 dark:text-white">Issue Date</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-zinc-900 dark:text-white">Due Date</th>
                <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-zinc-900 dark:text-white">Status / Fine</th>
                <th scope="col" className="relative py-3.5 pl-3 pr-6"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-900">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-zinc-500">Loading...</td>
                </tr>
              ) : issues.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-sm text-zinc-500">No issue records found.</td>
                </tr>
              ) : (
                issues.map((record) => {
                  const isOverdue = new Date() > new Date(record.dueDate) && record.status === "issued";
                  return (
                    <tr key={record._id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                      <td className="whitespace-nowrap py-4 pl-6 pr-3 text-sm text-zinc-900 dark:text-white">
                        <div className="font-medium">{record.studentId?.name || "Unknown"}</div>
                        <div className="text-xs text-zinc-500">{record.studentId?.enrollmentNumber}</div>
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-zinc-900 dark:text-white">
                        {record.bookId?.bookName || "Unknown"}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-500 dark:text-zinc-400">
                        {new Date(record.issueDate).toLocaleDateString()}
                      </td>
                      <td className={`whitespace-nowrap px-3 py-4 text-sm ${isOverdue ? 'text-red-600 dark:text-red-500 font-medium' : 'text-zinc-500 dark:text-zinc-400'}`}>
                        {new Date(record.dueDate).toLocaleDateString()}
                      </td>
                      <td className="whitespace-nowrap px-3 py-4 text-sm text-zinc-500 dark:text-zinc-400">
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ${
                            record.status === "issued" 
                              ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-500"
                              : "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-500"
                          }`}>
                            {record.status === "issued" ? "Issued" : "Returned"}
                          </span>
                          {record.status === "returned" && record.finePaid > 0 && (
                            <span className="text-red-600 dark:text-red-500 text-xs font-medium bg-red-50 dark:bg-red-500/10 px-2 py-1 rounded-md">
                              Fine: ₹{record.finePaid}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="relative whitespace-nowrap py-4 pl-3 pr-6 text-right text-sm font-medium">
                        {record.status === "issued" && (
                          <button
                            onClick={() => handleReturn(record._id)}
                            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-900 dark:text-blue-500 dark:hover:text-blue-400"
                          >
                            <ArrowRightLeft className="h-4 w-4" />
                            Return
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Issue Book"
      >
        <form onSubmit={handleIssue} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-300">Select Student</label>
            <select
              required
              value={formData.studentId}
              onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
              className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-zinc-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 focus:ring-2 focus:ring-blue-600 sm:text-sm"
            >
              <option value="">Select a student...</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.name} ({student.enrollmentNumber})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-300">Select Book</label>
            <select
              required
              value={formData.bookId}
              onChange={(e) => setFormData({ ...formData, bookId: e.target.value })}
              className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-zinc-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 focus:ring-2 focus:ring-blue-600 sm:text-sm"
            >
              <option value="">Select a book...</option>
              {books.filter(b => b.availableQuantity > 0).map((book) => (
                <option key={book._id} value={book._id}>
                  {book.bookName} (Available: {book.availableQuantity})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-zinc-900 dark:text-zinc-300">Due Date</label>
            <input
              required
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="mt-1 block w-full rounded-md border-0 py-2 px-3 text-zinc-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 focus:ring-2 focus:ring-blue-600 sm:text-sm"
            />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="rounded-md bg-white dark:bg-zinc-800 px-3 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-300 shadow-sm ring-1 ring-inset ring-zinc-300 dark:ring-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Issue Book
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
