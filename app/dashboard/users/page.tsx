export default function UsersPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <table className="table-auto w-full border-collapse border border-gray-300 dark:border-gray-600">
        <thead>
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border p-2">1</td>
            <td className="border p-2">John Doe</td>
            <td className="border p-2">john@example.com</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
