import { use, useState } from "react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setToken("");

    try {
      const response = await fetch(
        "https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/login",
        {
          method: "POST",
          headers: {
            "Content Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );
      const data = await response.json();
      if (response.ok) {
        setToken(data.token);
        setMessage("Login Succesfull");
      } else {
        setMessage(data.message || "Login Failed");
      }
    } catch (error) {
      setMessage("Something Went Wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>User Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br></br>
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br></br>

        <button type="submit" disabled={loading}>
          {loading ? "Logging In" : "Login"}
        </button>
      </form>

      {message && <p>{message}</p>}
      {token && (
        <p>
          <strong>Token</strong>
          {token}
        </p>
      )}
    </div>
  );
}
export default Login;
