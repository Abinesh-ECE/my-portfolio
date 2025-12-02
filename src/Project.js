import { 
  FaTasks, 
  FaDatabase, 
  FaBook, 
  FaUserLock
} from "react-icons/fa";
import { RiChatSmile3Fill } from "react-icons/ri";

const Project = () => {

  const projects = [
    {
      name: "TO-DO-List",
      description: "A task management application to keep track of daily activities.",
      icon: <FaTasks style={{ color: "#4CAF50" }}  className="text-4xl"/>,
     
    },
    {
      name: "Crud List",
      description: "To have a Hands-on Experience in Crud Operations ",
      icon: <FaDatabase style={{ color: "#FF572" }}  className="text-4xl"/>,
      link:"https://github.com/Abinesh-ECE/gitcrudoperations"
    },
    {
      name: "booksy",
      description: "A system or module designed for efficient cataloging and management of books, allowing users to add new book entries with details such as title, author, and ISBN.",
      icon: <FaBook style={{ color: "yellow" }} className="text-4xl" />,
    },
    {
      name: "Registration & Login form",
      description: "A secure login and registration form with validation using React.",
      icon: <FaUserLock style={{ color: "#795548" }} className="text-4xl" />,
    },
    {
      name: "ClenexUI",
      description: "A focused UI/UX design project for a modern chat application. Developed to enhance skills in user interface design, component layout, and creating an intuitive user experience.",
      icon: <RiChatSmile3Fill style={{ color: "#673AB7" }} aria-label="Chat App Icon" className="text-4xl" /> ,
    },
  ];

  return (
    <div className='max-w-6xl mx-auto pt-8 px-4 py-10 text-white font-bold' data-aos="fade-up">
      <h2 className="text-3xl text-center">My <span className="bg-gradient-to-r from-indigo-500 to-cyan-500 bg-clip-text text-transparent font-extrabold">Projects</span></h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 pt-12 ">
        {projects.map((project, index) => (
          <div key={index} className="flex flex-col items-center justify-center bg-gray-700 rounded-xl shadow-sm hover:shadow-cyan-500 hover:scale-105 transform transition animate-pulse">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 flex flex-col items-center justify-center py-6 "
            >
              {project.icon}
              <h3 className="pt-4 text-gray-300 ">{project.name}</h3>
              <p className="pt-2 text-white font-normal">{project.description}</p>
              
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Project;
