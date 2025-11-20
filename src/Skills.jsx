import React from "react";
import { skillsInfo } from "./Constants";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-black "
    >
      {/* section title */}
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">SKILLS</h2>
        <div className="w-24 h-1 bg-blue-600 mx-auto my-2"></div>
        <p className="text-white text-xl font-semibold ">
          A collection of my technical skills and exoertise honed through
          various projects and experience
        </p>
      </div>

      {/* skills categories  */}
      <div className="grid grid-cols-2 w-full p-8 gap-4">
        {skillsInfo.map((category) => (
          <div
            key={category.title}
            className="bg-gray-800 backdrop-blur-md px-4 sm:px-10 rounded-2xl border-white shadow-orange-400"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold text-white text-center mb-4">
              {category.title}
            </h3>

            <div className=" grid grid-cols-2 p-4 gap-2 w-full">
              {category.skills.map((skill) => (
                <div className="flex items-center flex-col justify-between space-x-2 bg-transparent border-2 border-white rounded-2xl p-4 text-center">
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="w-6h-6 sm:w-8 sm:h-8"
                  />
                  <p className="text-xs sm:text-sm text-white">{skill.name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
