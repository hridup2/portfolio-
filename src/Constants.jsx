import htmlLogo from "./assets/skills/html.png";
import javascriptLogo from "./assets/skills/javascript.png";
import reactjsLogo from "./assets/skills/reactjs.png";
import tailwindcssLogo from "./assets/skills/tailwindcss.png";
import springbootLogo from "./assets/skills/springboot.png";
import mysqlLogo from "./assets/skills/mysql.png";
import javaLogo from "./assets/skills/java.png";
import pythonLogo from "./assets/skills/python.png";
import gitLogo from "./assets/skills/git.png";
import githubLogo from "./assets/skills/github.png";
import vscodeLogo from "./assets/skills/vscode.png";
import postmanLogo from "./assets/skills/postman.png";


// Education Section Logo's
import buddhaAcademyLogo from "./assets/education/buddhaAcademy.png";
import lawrenceLogo from "./assets/education/St.lawrence.png";
import sunwayLogo from "./assets/education/SunwayInt.png";

// Project Section Logo's
import travelLogo from "./assets/project/travel.png";

export const skillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Springboot", logo: springbootLogo },
      { name: "MySQL", logo: mysqlLogo },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
    ],
  },
];

export const education = [
  {
    id: 0,
    img: buddhaAcademyLogo,
    school: "Buddha Academy School, bhakundebesi",
    date: "Sept 2022 - July 2024",
    grade: "3.61 CGPA",
    desc: "I have completed my 10th education from Buddha Academy School, BhakundeBesi",
    degree: "SEE",
  },
  {
    id: 1,
    img: lawrenceLogo,
    school: "St.lawrance college, Chabahil",
    date: "Sept 2017 - Aug 2019",
    grade: "3.4",
    desc: "I completed my 12 education from St.Lawrence college, Chabahil, where i studied computer science",
    degree: "SLC ",
  },
  {
    id: 2,
    img: sunwayLogo,
    school: "Sunway Int'l business school, maitidevi",
    date: "Apr 2020 - March 2024",
    grade: "3.3",
    desc: "I completed my bachelor's degree in BIT (bachelor in information technology) from Sunway Int'l Business School, maitidevi.",
    degree: "BIT-Bachelor in Information Technology",
  },
];

export const projects = [
  {
    id: 0,
    title: "Travel Booking system",
    description:
      "A powerful and user-friendly React.js application designed to book and view the information about the possible destination",
    image: travelLogo,
    tags: ["React js", "Springboot", "API"],
    github:
      "https://github.com/codingmastr/GitHub-Profile-Search-App-Using-React-JS",
    // webapp: "https://githubprofiledetective.netlify.app/",
  },
];
