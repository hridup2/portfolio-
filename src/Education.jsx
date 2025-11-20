import React from "react";
import { education } from "./Constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-16 pb-16 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-black"
    >
      {/* section title */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white">Education</h2>
        <div className="w-32 h-1 bg-purple-700 mx-auto mt-3"></div>
        <p className="text-white mt-3 text-lg font-semibold">
          My education has been a journey of learning and development. Here are
          the details of my academic background.
        </p>
      </div>

      {/* education timeline */}
      <div className="relative">
        {/* vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-white h-full"></div>

        {/* education entries */}
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className="flex flex-col items-center mb-16 
            "
          >
            {/* Timeline circle */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-400 border-4 border-[#8245ec] rounded-full flex justify-center items-center z-10">
              <img
                src={edu.img}
                alt={edu.school}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* content section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
            >
              {/* flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* school logo */}
                <div className="w-24 h-16 bg-white rounded-md overflow-hidden">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Degree, school name, and date */}
                <div className="flex flex-col justify-between">
                  <h3 className="text-xl sm:text-xl font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <h4 className="text-md sm:text-sm text-gray-300">
                    {edu.school}
                  </h4>
                  <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 font-bold">Grade: {edu.grade}</p>
              <p className="mt-4 text-gray-400">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
