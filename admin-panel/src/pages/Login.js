import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

const handleLogin = async () => {
  await loginUser(email, password);
};

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // later connect API
    navigate("/dashboard");
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <div className="p-6 border shadow rounded">
        <h2 className="mb-4">Admin Login</h2>

        <input placeholder="Email" className="block mb-2 border p-2" />
        <input
          placeholder="Password"
          type="password"
          className="block mb-2 border p-2"
        />

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white px-4 py-2"
        >
          Login
        </button>
      </div>
    </div>
  );
}