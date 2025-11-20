import React from "react";
import profile from "./assets/profile.JPG";

const About = () => {
  return (
    <section
      id="about"
      className="lg:px-[5vw] font-sans w-full bg-black min-h-[40vw] pt-24"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center">
        {/* left side */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Hridup Tamang
          </h2>
          {/* skills heading with typing effect  */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight ">
            <span className="text-white"> I am a Developer</span>
          </h3>
          <p className="text-base sm:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
            I am a Motivated and technically proficient BCS-IT student with
            foundational knowledge in Spring Boot, Python, and React. Seeking an
            internship to apply my learning, gain practical experience in
            software development, and contribute to innovative projects. Eager
            to learn and grow within a dynamic tech environment.
          </p>
          {/* Resume Button  */}
          <a
            href="https://drive.google.com/file/d/1_pLl2wjYVCU-wnqXIhjhYr0YC0SJXvwv/view?usp=sharing"
            target="-blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105 border border-solid bg-blue-600"
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right side  */}
        <div className="flex justify-center md:justify-end w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full overflow-hidden">
          <img
            src={profile}
            alt="Hridup Tamang"
            className="w-full h-full rounded-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
