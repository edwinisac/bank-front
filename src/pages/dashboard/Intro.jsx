import "./intro.css";
import introImg from "../../assets/dashboard-illustration.png";

export default function Intro() {
  return (
    <div className="intro">

      <div className="intro-left">
        <h1>Hi Edwin,</h1>
        <p>
          You have <span>24 overdue loan cases</span> requiring attention.
        </p>
      </div>

      <div className="intro-right">
        <img src={introImg} alt="dashboard illustration" />
      </div>

    </div>
  );
}