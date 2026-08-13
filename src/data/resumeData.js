import { BookOpen, Briefcase, Code, GraduationCap, Layout, Mail, User, Github, Linkedin, ExternalLink } from 'lucide-react';

export const resumeData = {
  personalInfo: {
    name: "Ravi Prakash Ranjan",
    role: "Electronics and Communication Engineer & Full Stack Developer",
    email: "raviprakashranjan66@gmail.com",
    phone: "9525616783",
    linkedin: "https://linkedin.com/in/ravi-prakash-ranjan-8983a1324",
    github: "https://github.com/Ravi-tech-hub",
    location: "Ravangla, Sikkim",
    about: "I am a passionate Electronics and Communication Engineering student with a strong flair for Full Stack Web Development. I love building intuitive and secure applications, solving complex problems, and continuously learning new technologies. My goal is to leverage my technical skills to create impactful digital solutions."
  },
  education: [
    {
      institution: "National Institute of Technology Sikkim",
      degree: "Bachelor of Technology in Electronics and Communication Engineering",
      year: "June 2027",
      grade: "CGPA: 7.97 / 10",
      location: "Ravangla, Sikkim"
    },
    {
      institution: "Vivekanand Mission Vidyapeeth",
      degree: "Class 12 (CBSE)",
      year: "2022",
      grade: "82.8%",
      location: "Bihar" 
    },
    {
      institution: "Regional Secondary School",
      degree: "Class 10 (CBSE)",
      year: "2020",
      grade: "85.2%",
      location: "Bihar"
    }
  ],
  projects: [
    {
      title: "Smart Finance Tracker",
      tech: "MERN Stack (MongoDB, Express.js, React.js, Node.js, JWT)",
      description: "A comprehensive finance management tool ensuring secure data handling and insightful visualization.",
      features: [
        "Implemented JWT-based authentication for secure user login and signup.",
        "Enabled users to add and delete income and expense records with full CRUD support.",
        "Visualized financial data using interactive Bar, Pie, and Line charts.",
        "Provided data export functionality for offline analysis."
      ],
      icon: Layout
    },
    {
      title: "E-commerce Website for Clothing",
      tech: "HTML, CSS, Tailwind CSS, JavaScript, PHP, MySQL",
      description: "A full-stack e-commerce platform with robust admin and user functionalities.",
      features: [
        "Built a platform for browsing, cart management, and secure product purchases.",
        "Implemented user/admin authentication and role-based authorization.",
        "Deployed an admin dashboard with full CRUD functionality for product management."
      ],
      icon: Briefcase
    },
    {
      title: "Airbnb Clone",
      tech: "Node.js, Express.js, MongoDB, EJS",
      description: "A rental booking platform replicating core Airbnb features.",
      features: [
        "Role-based access for Users and Hosts.",
        "Secure login/signup and session-based authentication.",
        "Host-side property management (add/update/delete listings).",
        "User features to explore listings and manage favorites."
      ],
      icon: User
    }
  ],
  skills: {
    programming: ["C", "C++", "JavaScript", "MATLAB", "Verilog"],
    webDev: ["HTML", "CSS", "Tailwind CSS", "React.js", "Node.js", "Express.js", "PHP"],
    databases: ["MySQL", "MongoDB"],
    tools: ["VS Code", "Git", "GitHub", "Postman", "XAMPP", "Xilinx Vivado"],
    core: ["Data Structures & Algorithms (DSA)", "Object-Oriented Programming (OOP)", "Digital Electronics"],
    soft: ["Teamwork", "Time Management", "Communication", "Adaptability"]
  },
  achievements: [
    "Collaborated with a multidisciplinary team to design and develop the official cultural fest website of the college.",
    "Participated in Smart India Hackathon (SIH) 2023 and 2024.",
    "Developed full-stack applications showcasing strong proficiency in web technologies."
  ],
  responsibilities: [
    "Concept Development Team: Web Development Cell (WDC)",
    "Event Management Lead: Anuvrat Departmental Club (ECE)"
  ]
};
