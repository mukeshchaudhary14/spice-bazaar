import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Users() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-4">
          <h2>Users</h2>

          <table className="w-full border">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Mukesh</td>
                <td>test@gmail.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}