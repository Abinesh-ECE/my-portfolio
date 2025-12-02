import {
  FaHtml5,
  FaCss3Alt,
  FaJs, // Replaced 'Angular' with a generic 'Code' or 'Microchip' if available in FA, but React is the closest similar icon you have imported.
  FaJava,
  FaCode, // Using a generic code icon for a backend/database skill
  FaDatabase, // Using FaDatabase for MySQL
} from "react-icons/fa";

import { SiAngular } from "react-icons/si";

// NOTE: You would need to add FaCode and FaDatabase to your import list above.

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500 text-4xl" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-4xl" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-4xl" /> },
  { name: "Angular", icon: <SiAngular className="text-cyan-400 text-4xl" /> }, // Used FaReact as a placeholder for a framework
  { name: "Java", icon: <FaJava className="text-red-500 text-4xl" /> },
  { name: "MySQL", icon: <FaDatabase className="text-sky-600 text-4xl" /> }, // Used FaDatabase
  { name: "SpringBoot", icon: <FaCode className="text-green-500 text-4xl" /> }, // Used FaCode as a generic code/backend icon
  { name: "TypeScript", icon: <FaCode className="text-blue-700 text-4xl" /> }, // Used FaCode as a generic language icon
];

const Skills = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10" data-aos="fade-up">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">My <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent font-extrabold">Skills</span></h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-gray-700 p-6 rounded-xl flex flex-col items-center shadow-sm justify-center hover:scale-105 transform transition hover:shadow-cyan-500 animate-pulse"
          >
            {skill.icon}
            <p className="text-white mt-2 text-sm font-medium">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
