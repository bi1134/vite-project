import { useState } from "react";

export default function Register({ onSwitchToLogin, onSubmit }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmit) {
      onSubmit(username, email, password);
    }
  };

  return (
    <div className="form-box register">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-box">
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <label>Username</label>
        </div>

        <div className="input-box">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label>Email</label>
        </div>

        <div className="input-box">
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <label>Password</label>
        </div>


        <div className="remember-forgot">
          <label>
            <input type="checkbox" required />
            I agree to the terms & conditions
          </label>
        </div>

        <button type="submit" className="btn">
          Register
        </button>

        <div className="login-register">
          <p>
            Already have an account?{" "}
            <a href="#" onClick={onSwitchToLogin}>
              Login
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
