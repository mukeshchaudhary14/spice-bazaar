import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Orders() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-4">
          <h2>Orders</h2>

          <table className="w-full border">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Mukesh</td>
                <td>₹1000</td>
                <td>Processing</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}