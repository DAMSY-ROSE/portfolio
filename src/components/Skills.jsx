import "./Skills.css";

const skillsData = [
  { id: 1, name: "Programming languages (Python, Java, C++,)", icon: "💻", level: 75, category: "Backend" },
  { id: 2, name: "Adaptability (learning new tools quickly)", icon: "🔄", level: 75, category: "Backend" },
  { id: 3, name: "Mobile development", icon: "📱", level: 60, category: "Frontend" },
  { id: 4, name: "Web development", icon: "🌐", level: 75, category: "Frontend" },
  { id: 5, name: "Database management", icon: "🗄️", level: 70, category: "Backend" },
  { id: 6, name: "Collaboration & teamwork", icon: "🤝", level: 85, category: "Both" },
  { id: 7, name: "Communication", icon: " 🗣️", level: 80, category: "Frontend" },
];

function SkillCard({ name, icon, level, category }) {
  return (
    <div className="skill-card">
      <div className="skill-card__header">
        <span className="skill-card__icon">{icon}</span>
        <div>
          <h3 className="skill-card__name">{name}</h3>
          <span className="skill-card__category">{category}</span>
        </div>
      </div>
      <div className="skill-card__bar-container">
        <div className="skill-card__bar" style={{ width: `${level}%` }}></div>
      </div>
      <p className="skill-card__level">{level}%</p>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">Technologies I work with</p>
        <div className="skills__grid">
          {skillsData.map((skill) => (
            <SkillCard
              key={skill.id}
              name={skill.name}
              icon={skill.icon}
              level={skill.level}
              category={skill.category}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export default Skills;
