import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  // smooth scroll function
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 container mx-auto text-center flex flex-col bg-black">
      {/* Name and logo */}
      <h2 className="text-2xl font-semibold">Hridup Tamang</h2>

      {/* Navigation links */}
      <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
        {[
          { name: "About", id: "about" },
          { name: "Skills", id: "skills" },
          { name: "Experience", id: "experience" },
          { name: "Projects", id: "projects" },
          { name: "Education", id: "education" },
        ].map((item, index) => (
          <button
            key={index}
            onClick={() => handleScroll(item.id)}
            className="hover:font-bold my-1"
          >
            {item.name}
          </button>
        ))}
      </nav>

      {/* Social media Icons */}
      <div className="flex flex-wrap justify-center space-x-4 mt-4">
        {[
          {
            icon: <FaFacebook />,
            link: "https://www.facebook.com/tarun.kaushik.3511041/",
          },
          {
            icon: <FaTwitter />,
            link: "https://twitter.com/CodingMaster6?s=09",
          },
          {
            icon: <FaLinkedin />,
            link: "https://www.linkedin.com/in/tarun-kaushik-553b441a4",
          },
          {
            icon: <FaInstagram />,
            link: "https://www.instagram.com/coding_.master/",
          },
          {
            icon: <FaYoutube />,
            link: "https://www.youtube.com/codingmasteryt",
          },
        ].map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl transition-transform transform hover:scale-110"
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Copyright Text */}
      <p className="text-sm mt-4">
        © 2025 Hridup Tamang. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
