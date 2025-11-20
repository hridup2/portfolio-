import React from "react";
import Contact from "./Contact";
import Education from "./Education";
import Skills from "./Skills";
import Project from "./Project";
import NavBar from './NavBar';
import About from "./About";
import Footer from './Footer';

function App() {
  const sections = [
    { id: "navbar", component: <NavBar /> },
    { id: "about", component: <About /> },
    { id: "skills", component: <Skills /> },
    { id: "education", component: <Education /> },
    { id: "projects", component: <Project /> },
    { id: "contact", component: <Contact /> },
    { id: "footer", component: <Footer /> },
  ];

  return (
    <div className="relative">
      {sections.map((section) => (
        <div key={section.id} id={section.id}>
          {section.component}
        </div>
      ))}
    </div>
  );
}

export default App;
