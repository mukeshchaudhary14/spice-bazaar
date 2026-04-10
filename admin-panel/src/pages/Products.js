import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Table from "../components/Table";

export default function Products() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />

        <div className="p-4">
          <h2 className="text-xl mb-4">Products</h2>

          <button className="bg-green-500 text-white px-3 py-1 mb-4">
            Add Product
          </button>

          <table className="w-full border">
            <thead>
              <tr>
                <th>Name</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Cardamom</td>
                <td>₹500</td>
                <td>20</td>
                <td>
                  <button>Edit</button>
                  <button className="ml-2 text-red-500">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}