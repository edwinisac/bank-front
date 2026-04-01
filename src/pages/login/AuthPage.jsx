import "./authpage.css";
import illustration from "../../assets/illustration.png";
import sideImage from "../../assets/side-image.png";

export default function Login() {
  return (
    <div className="login-container">

      {/* LEFT PANEL */}
      <div className="login-left">
        <div className="left-top">
          <h3 className="logo">☰ Login</h3>
        </div>

        <div className="left-content">
          <h1>Loan Recovery System</h1>
          <p>Manage and track overdue loans efficiently.</p>
        </div>

        <div className="left-image">
          <img src={sideImage} alt="side visual" />
        </div>

        <div className="left-footer">
          <p>Bank Internal System</p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="login-right">

        {/* Top Illustration */}
        <div className="right-illustration">
          <img src={illustration} alt="dashboard preview" />
        </div>

        {/* Login Card */}
        <div className="login-card">
          <h2>Welcome Back</h2>
          <p className="subtitle">Login to continue</p>

          <form className="login-form">
            <input type="text" placeholder="Email / Employee ID" required />
            <input type="password" placeholder="Password" required />

            <div className="login-options">
              <span></span>
              <a href="#">Register User</a>
            </div>

            <button type="submit">Login</button>
          </form>

          <p className="footer-text">Bank Internal System</p>
        </div>

      </div>
    </div>
  );
}