// Team.jsx
import React from "react";

const teamMembers = [
  {
    name: "Mohd Faiz",
    role: "FULL Stack Developer",
    imgSrc: "https://github.com/Faiz123760.png",
    github: "https://github.com/Faiz123760",
    linkedin: "https://www.linkedin.com/in/mohd-faiz-0493bb2a7",
    quote: "Code is the poetry of a machine, translating ideas into digital reality",
    animationDelay: "0s",
  },
  {
    name: "Danish Iqbal",
    role: "MERN Stack Developer",
    imgSrc: "https://github.com/Danish7754.png",
    github: "https://github.com/Danish7754",
    linkedin: "https://www.linkedin.com/in/vikash-burman-33517824a/",
    quote: "Every algorithm is a brushstroke, painting the canvas of digital innovation",
    animationDelay: "0.2s",
  },
  {
    name: "Mohd Fareed",
    role: "MERN Stack Developer",
    imgSrc: "https://github.com/MohdFareed37.png",
    github: "https://github.com/MohdFareed37",
    linkedin: "https://www.linkedin.com/in/vishal-563015231/",
    quote: "In the language of programming, innovation speaks louder than code",
    animationDelay: "0.4s",
  },
  {
    name: "Mohd Alkaif",
    role: "MERN Stack Developer",
    imgSrc: "https://github.com/alkaif6388.png",
    github: "https://github.com/alkaif6388",
    linkedin: "https://www.linkedin.com/in/sachin-kumar-7b6a121a6/",
    quote: "Coding is the silent language that powers the dynamic symphony of the internet",
    animationDelay: "0.6s",
  },
];

const Team = () => {
  return (
    <section id="team" className="py-5 py-lg-5 my-3">
      <div className="container">
        <div className="row justify-content-center mb-5">
          <div className="col-12 text-center">
            <h2 className="display-5 fw-bold mb-3">MEET OUR TEAM</h2>
            <p className="lead text-muted">
              MockMaster Team: Harmonizing Expertise for Your Exam Success Journey and Beyond!
            </p>
          </div>
        </div>

        <div className="row g-4">
          {teamMembers.map((member, idx) => (
            <div className="col-md-6 col-lg-3" key={idx}>
              <div
                className="card h-100 border-0 shadow-sm animate__animated animate__fadeInUp animate__fast"
                style={{ animationDelay: member.animationDelay }}
              >
                <div className="card-body text-center p-4">
                  <div className="mb-4">
                    <img
                      src={member.imgSrc}
                      alt={member.name}
                      className="rounded-circle img-fluid shadow"
                      style={{ width: "150px", height: "150px", objectFit: "cover" }}
                    />
                  </div>
                  <h3 className="h4 mb-2">{member.name}</h3>
                  <p className="text-primary mb-3">{member.role}</p>
                  <p className="text-muted mb-4">"{member.quote}"</p>
                  <div className="d-flex justify-content-center">
                    <a href={member.github} target="_blank" rel="noopener noreferrer" className="text-dark me-3">
                      <i className="fab fa-github fa-lg"></i>
                    </a>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-dark">
                      <i className="fab fa-linkedin fa-lg"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
