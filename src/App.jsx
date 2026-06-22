import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
const portfolioData = {
  name: "Adelusi Precious",
  title: "Software Engineering Student | Java & Web Developer",
  bio: "I build responsive, secure, and efficient software solutions.",
  email: "adelusiprecious09@gmail.com",
  phone: "+234 9151377789",
  location: "Ibadan, Nigeria",
  github: "github.com/DAMSY-ROSE",
};

function App() {
  return (
    <div className="app">
      <Navbar ownerName={portfolioData.name} />
      <Hero
        name={portfolioData.name}
        title={portfolioData.title}
        bio={portfolioData.bio}
      />
      <About
        name={portfolioData.name}
        bio={portfolioData.bio}
        email={portfolioData.email}
        phone={portfolioData.phone}
        location={portfolioData.location}
        github={portfolioData.github}
        linkedin={portfolioData.linkedin}
      />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer ownerName={portfolioData.name} />
    </div>
  );
}
export default App;
