import { useState } from "react";

const Login = ({ onLogin }) => {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (username === "Manjula" && password === "123456") {
      onLogin(true);
    } else {
      alert("Wrong username or password");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">

      <form
        onSubmit={handleSubmit}
        className="border p-6 rounded-lg space-y-4"
      >
        <h2 className="text-xl font-semibold">Login</h2>

        <input
          type="text"
          placeholder="Username"
          className="border p-2 w-full"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-black font-medium cursor-pointer text-white px-4 py-2 rounded w-full">
          Login
        </button>

      </form>

    </div>
  );
};

export default Login;