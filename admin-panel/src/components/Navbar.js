export default function Navbar() {
  return (
    <div className="flex justify-between bg-white shadow p-4">
      <h2 className="font-semibold">Admin Dashboard</h2>
      <button className="bg-red-500 text-white px-3 py-1 rounded">
        Logout
      </button>
    </div>
  );
}