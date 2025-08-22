import { useContext, useEffect, useState } from "react";
import { userContext } from "../context/globalContext";
import { useNavigate } from "react-router-dom";
import { Carousel, Spinner } from "react-bootstrap";
import "animate.css/animate.min.css";
import Team from "./Team";
function InfoCard({ title, content, footer, children }) {
  return (
    <div className="card shadow-sm border-0 h-100 animate__animated animate__fadeInUp">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text fs-4 flex-grow-1">{content}</p>
        {footer && <small className="text-muted">{footer}</small>}
        {children}
      </div>
    </div>
  );
}

function DynamicCard({ title, description, icon, imageUrl }) {
  return (
    <div className="card shadow-sm border-0 h-100 animate__animated animate__fadeInUp">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="card-img-top"
          style={{
            height: "180px",
            objectFit: "cover",
            borderTopLeftRadius: ".25rem",
            borderTopRightRadius: ".25rem",
          }}
        />
      )}
      <div className="card-body d-flex flex-column align-items-center text-center">
        <div className="mb-3" style={{ fontSize: "2.5rem", color: "#0d6efd" }}>
          {icon}
        </div>
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
      </div>
    </div>
  );
}

function Home() {
  const { userName, userID } = useContext(userContext);
  const [activeUsers, setActiveUsers] = useState(0);
  const [tasksPending, setTasksPending] = useState(0);
  const [greeting, setGreeting] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loadingActivities, setLoadingActivities] = useState(true);

  const navigate = useNavigate();

  const carouselPhotos = [
    {
      id: 1,
      url:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
      alt: "Mountain View",
      description: "Beautiful Mountain",
    },
    {
      id: 2,
      url:
        "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1000&q=80",
      alt: "Forest Path",
      description: "Serene Forest Path",
    },
    {
      id: 3,
      url:
        "https://images.unsplash.com/photo-1468071174046-657d9d351a40?auto=format&fit=crop&w=1000&q=80",
      alt: "Lake View",
      description: "Peaceful Lake",
    },
  ];

  useEffect(() => {
    // Simulate fetching stats
    setTimeout(() => {
      setActiveUsers(142);
      setTasksPending(5);
      setNotifications([
        "Your profile was updated successfully.",
        "New user registration pending approval.",
        "System maintenance scheduled for tonight.",
      ]);
    }, 1000);

    // Set greeting based on current time
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");

    // Fetch recent activities
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((res) => res.json())
      .then((data) => {
        setActivities(data);
        setLoadingActivities(false);
      })
      .catch(() => {
        setActivities([]);
        setLoadingActivities(false);
      });
  }, []);

  const infoCardsData = [
    { title: "User ID", content: userID, footer: "Your unique identifier" },
    {
      title: "Active Users",
      content: activeUsers,
      footer: "Currently active on your platform",
    },
    { title: "Tasks Pending", content: tasksPending, footer: "Tasks you need to complete" },
  ];

  const dynamicCardsData = [
    {
      title: "Analytics",
      description: "View detailed analytics and reports.",
      icon: <i className="bi bi-bar-chart-fill" />,
      imageUrl:
        "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "User Feedback",
      description: "Check recent feedback and reviews.",
      icon: <i className="bi bi-chat-dots-fill" />,
      imageUrl:
        "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "System Health",
      description: "Monitor system status and uptime.",
      icon: <i className="bi bi-heart-pulse-fill" />,
      imageUrl:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <div className="container my-5">
      {/* Welcome Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold animate__animated animate__fadeInDown">
          {greeting}, {userName}!
        </h1>
        <p className="lead text-muted animate__animated animate__fadeInDown animate__delay-1s">
          Here’s a quick overview of your dashboard.
        </p>
      </div>

      {/* Carousel */}
      <div className="mb-5">
        <Carousel fade>
          {carouselPhotos.map(({ id, url, alt, description }) => (
            <Carousel.Item key={id}>
              <img
                className="d-block w-100 rounded"
                src={url}
                alt={alt}
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
              <Carousel.Caption>
                <h5>{description}</h5>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>

      {/* Info Cards */}
      <div className="row g-4 mb-5">
        {infoCardsData.map(({ title, content, footer }, idx) => (
          <div className="col-md-4" key={idx}>
            <InfoCard title={title} content={content} footer={footer} />
          </div>
        ))}
      </div>

      {/* Notifications */}
      <div className="mb-5">
        <h4>Notifications</h4>
        {notifications.length === 0 ? (
          <p className="text-muted">No new notifications.</p>
        ) : (
          <ul className="list-group">
            {notifications.map((note, idx) => (
              <li key={idx} className="list-group-item animate__animated animate__fadeIn">
                {note}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Recent Activities */}
      <div className="mb-5">
        <h4>Recent Activities</h4>
        {loadingActivities ? (
          <div className="text-center my-3">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : activities.length === 0 ? (
          <p className="text-muted">No recent activities found.</p>
        ) : (
          <div className="row g-4">
            {activities.map(({ id, title, body }) => (
              <div key={id} className="col-md-4">
                <div className="card h-100 shadow-sm border-0 animate__animated animate__fadeInUp">
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-truncate">{title}</h5>
                    <p className="card-text text-truncate">{body}</p>
                    <button
                      className="btn btn-sm btn-outline-primary mt-auto align-self-start"
                      onClick={() => alert(`Details for activity ${id}`)}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dynamic Cards Section */}
      <div className="mb-5">
        <h4>Explore Features</h4>
        <div className="row g-4">
          {dynamicCardsData.map(({ title, description, icon, imageUrl }, idx) => (
            <div key={idx} className="col-md-4">
              <DynamicCard title={title} description={description} icon={icon} imageUrl={imageUrl} />
            </div>
          ))}
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="text-center">
        <h4 className="mb-4">Quick Actions</h4>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <button className="btn btn-primary px-4 py-2" onClick={() => navigate("/dash/add")}>
            Add New User
          </button>
          <button className="btn btn-success px-4 py-2" onClick={() => navigate("/dash/view")}>
            View Reports
          </button>
          <button className="btn btn-warning px-4 py-2 text-white" onClick={() => alert("Settings clicked!")}>
            Settings
          </button>
        </div>
      </div>

      <Team/>
    </div>
  );
}

export default Home;
