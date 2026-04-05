import { useEffect, useState } from "react";
import "./intro.css";

import img1 from "../../assets/hero-images/customer-relations.jpg";
import img2 from "../../assets/hero-images/bank-building.png";
import img3 from "../../assets/hero-images/building-customer-trust.jpg";
import img4 from "../../assets/hero-images/mobile-banking.jpeg";

export default function Intro() {
  const images = [img1, img2, img3, img4];
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="intro-card">
      <div className="intro-overlay"></div>

      <div className="intro-content">
        <div className="intro-left">
          <p className="intro-badge">Example Bank</p>
          <h1>Recovery Operations Dashboard</h1>
          <p className="intro-text">
            You have <span>24 overdue loan cases</span> requiring immediate
            attention. Track collections, review accounts, and manage recovery
            operations from one place.
          </p>

          <div className="intro-stats">
            <div className="stat-box">
              <h3>24</h3>
              <p>Overdue Cases</p>
            </div>

            <div className="stat-box">
              <h3>08</h3>
              <p>Pending Assignments</p>
            </div>

            <div className="stat-box">
              <h3>12</h3>
              <p>Payments Today</p>
            </div>
          </div>
        </div>

        <div className="intro-right">
          <div className="image-card">
            <img
              src={images[currentImage]}
              alt="Banking dashboard visual"
              className="intro-image"
            />

            <div className="image-dots">
              {images.map((_, index) => (
                <span
                  key={index}
                  className={currentImage === index ? "dot active" : "dot"}
                  onClick={() => setCurrentImage(index)}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}