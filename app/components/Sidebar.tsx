import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-4 p-4 bg-gray-200 dark:bg-gray-800">
      <Link href="/dashboard" className="hover:underline">Dashboard</Link>
      <Link href="/dashboard/users" className="hover:underline">Users</Link>
      <Link href="/dashboard/settings" className="hover:underline">Settings</Link>
    </nav>
  );
}
