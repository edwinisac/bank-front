import "./authpage.css";

export default function AuthPage() {
  return (
    <div className="container">
      <div className="card">
        <h2>Login</h2>

        <form>
          <input type="text" placeholder="gmail/number" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">Login</button>
        </form>

        <p  className="toggle">
            Don't have an account? Register
        </p>
      </div>
    </div>
  );
}
