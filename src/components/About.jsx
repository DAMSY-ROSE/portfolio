import "./About.css";
function About({ name, bio, email, phone, location, github }) {
  const personalInfo = [
    { label: "Adelusi Precious", value: name, icon: "👤" },
    { label: "adelusiprecious09@gmail.com", value: email, icon: "📧" },
    { label: "+2349151377789", value: phone, icon: "📱" },
    { label: "Ibadan, Nigeria", value: location, icon: "📍" },
    { label: "github.com/DAMSY-ROSE", value: github, icon: "🐙" },
    
  ];
  return (
    <section id="about" className="about">
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        <div className="about__grid">
          <div className="about__text">
            <h3>Who Am I?</h3>
            <p>{bio}</p>
            <p>Passionate about coding and creating solutions.</p>
          </div>
          <div className="about__info">
            {personalInfo.map((item) => (
              <div key={item.label} className="about__info-item">
                <span className="about__info-icon">{item.icon}</span>
                <div>
                  <span className="about__info-label">{item.label}</span>
                  <span className="about__info-value">{item.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
