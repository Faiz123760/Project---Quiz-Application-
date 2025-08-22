import { useEffect, useState } from "react";
import "animate.css/animate.min.css";

function About() {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching about content from API
    setTimeout(() => {
      setAboutData({
        header: "About Us",
        subheader: "Learn more about our mission and values.",
        storyTitle: "Our Story",
        storyLead:
          "We are dedicated to building the best user experience possible. Our team is passionate about creating intuitive and efficient solutions for our users.",
        storyText:
          "Founded in 2020, our company has grown steadily with a focus on innovation, quality, and customer satisfaction. We believe in transparency, collaboration, and continuous improvement.",
        values: [
          { icon: "🚀", text: "Innovation driven approach" },
          { icon: "🤝", text: "Customer-first mindset" },
          { icon: "🌍", text: "Global community" },
        ],
        imageUrl:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      });
      setLoading(false);
    }, 1200);
  }, []);

  if (loading) {
    return (
      <div className="text-center my-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      {/* Page Header */}
      <div className="text-center mb-5 animate__animated animate__fadeInDown">
        <h1 className="display-4 fw-bold">{aboutData.header}</h1>
        <p className="lead text-muted">{aboutData.subheader}</p>
      </div>

      {/* Two-column content */}
      <div className="row align-items-center">
        {/* Image Section */}
        <div className="col-md-6 mb-4 mb-md-0 animate__animated animate__fadeInLeft">
          <img
            src={aboutData.imageUrl}
            alt="About Us"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Text Section */}
        <div className="col-md-6 animate__animated animate__fadeInRight">
          <h2 className="mb-3">{aboutData.storyTitle}</h2>
          <p className="lead text-secondary">{aboutData.storyLead}</p>
          <p>{aboutData.storyText}</p>
          <ul className="list-group list-group-flush">
            {aboutData.values.map(({ icon, text }, idx) => (
              <li key={idx} className="list-group-item">
                <span style={{ fontSize: "1.2rem", marginRight: "8px" }}>
                  {icon}
                </span>
                {text}
              </li>
            ))}
          </ul>
          <button
            className="btn btn-primary mt-4"
            onClick={() => alert("Contact form coming soon!")}
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
}

export default About;
