import React from "react";
import { projects } from "./Constants";

const Project = () => {
  return (
    <section
      id="project"
      className="py-24 px-[7vw] md:px-[5vw] lg:px-[12vw] font-sans bg-black"
    >
      <div className="text-center mb-4">
        <h2 className="text-white font-bold text-3xl sm:text-4xl ">Projects</h2>
        <div className=" bg-blue-600 w-24 h-1 mx-auto my-2"></div>
        <p className="text-xl font-semibold text-white">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-center">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className=" border border-white bg-gray-700 rounded-2xl backdrop-blur-md shadow-2xl overflow-hidden transition-transform duration-300 hover:-translate-x-2"
          >
            <div className="p-4">
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <div className="p-2">
              <h3 className="text-2xl font-bold text-blue-600 mb-2">
                {proj.title}
              </h3>
              <p className="text-white mb-2 line-clamp-3 font-semibold">
                {proj.description}
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
              {proj.tags.map((tag, index) => (
                <span
                  key={index}
                  className="p-1 inline-block text-xs font-semibold text-white border-black rounded-xl bg-blue-600"
                >
                  {tag}
                </span>
              ))}
              </div>
            </div>
            <div className="p-2 pb-4 flex justify-center gap-4">
              <a
                href={proj.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-center font-semibold text-sm p-4 hover:bg-purple-700 border border-white rounded-2xl"
              >
                View Code
              </a>
              <a
                href={proj.webapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-center font-semibold text-sm p-4 hover:bg-purple-700 border border-white rounded-2xl"
              >
                View Live
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Project;
