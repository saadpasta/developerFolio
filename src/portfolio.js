/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 1000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Charlie Atkinson",
  title: "Hi, I'm Charlie",
  subTitle:
    "BSc Robotics and AI graduate from the University of Hull. I build end-to-end machine learning systems—from computer vision and reinforcement learning models to full-stack RAG pipelines. Currently looking for Junior Machine Learning Engineer roles in the UK.",
  resumeLink: "./Charlie%20Atkinson%20Professional%20CV.docx", // Points to public/Charlie Atkinson Professional CV.docx
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/CharlieAtkinson",
  linkedin: "https://www.linkedin.com/in/charliexavatkinson",
  email: "charlie@charlesxatkinson.co.uk",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I Do",
  subTitle: "MACHINE LEARNING ENGINEERING, COMPUTER VISION & ROBOTICS",
  skills: [
    "Build and deploy full-stack Retrieval-Augmented Generation (RAG) engines using FastAPI, Qdrant, and Docker",
    "Train computer vision and reinforcement learning models using PyTorch, YOLOv11, Stable-Baselines3, and OpenCV",
    "Develop autonomous multi-agent simulations and robotics systems in Python, C#, and ROS 2 Humble"
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "pytorch / ml",
      fontAwesomeClassname: "fas fa-brain"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    },
    {
      skillName: "sql / vector db",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "linux",
      fontAwesomeClassname: "fab fa-linux"
    },
    {
      skillName: "javascript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "next.js / react",
      fontAwesomeClassname: "fab fa-react"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "University of Hull, UK",
      logo: require("./assets/images/HullLogo.png"),
      subHeader: "BSc Robotics and Artificial Intelligence",
      duration: "Sept 2023 – July 2026",
      desc: "Focused on machine learning, computer vision, reinforcement learning, and autonomous robotics.",
      descBullets: [
        "Engineered a real-time computer vision referee using YOLOv11 Nano and OpenCV, achieving 0.970 mAP@50 and 12–15 FPS on CPU.",
        "Developed an autonomous multi-agent pursuit simulation in ROS 2 Humble achieving a First-Class grade (1st).",
        "Conducted end-to-end predictive modelling and fairness evaluation applying XGBoost, SHAP, and LIME."
      ]
    },
    {
      schoolName: "Bishop Stopford School",
      logo: require("./assets/images/BishopLogo.png"),
      subHeader: "A-Levels & Extended Project Qualification (EPQ)",
      duration: "September 2021 – June 2023",
      desc: "Achieved grade B in A-Level Maths and C in Physics and Computer Science. Completed EPQ titled 'Should We Be Afraid of Artificial Intelligence?'"
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: false,
  experience: [
    {
      Stack: "Machine Learning & Deep Learning",
      progressPercentage: "90%"
    },
    {
      Stack: "Python & Backend (FastAPI/Docker)",
      progressPercentage: "85%"
    },
    {
      Stack: "Computer Vision & Robotics",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Data Science Work Experience Project",
      company: "Virgin Media O2 (UK)",
      companylogo: require("./assets/images/VirginLogo.png"),
      date: "Summer 2024",
      desc: "Completed a data science project involving cleaning, analysing, and processing a large dataset.",
      descBullets: [
        "Evaluated multiple classification algorithms and selected a Random Forest Classifier based on validation performance.",
        "Tuned hyperparameters and evaluated results using confusion matrices and F1 scores to improve accuracy.",
        "Built data processing and visualisation workflows in Python (Scikit-learn, Matplotlib) and Excel."
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "MACHINE LEARNING, REINFORCEMENT LEARNING & ROBOTICS SYSTEMS",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"), // TODO: Replace with WikiLens screenshot
      projectName: "WikiLens — Verifiable Hybrid RAG Engine",
      projectDesc:
        "Full-stack RAG pipeline built with Python, FastAPI, Qdrant, and Next.js. Combines dense embeddings with BM25 sparse search and Cohere Rerank 3.5, featuring deterministic n-gram citation verification and a confidence abstention gate.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/CharlieAtkinson/wikilens"
        }
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"), // TODO: Replace with CarRacing screenshot/GIF
      projectName: "Autonomous Driving RL Agent (PPO)",
      projectDesc:
        "Vision-based Proximal Policy Optimisation agent trained in PyTorch and Stable-Baselines3 to drive from raw pixels in Gymnasium's CarRacing-v3. Achieved an 833.48 mean reward and 0% spinout rate across 20 unseen procedural tracks.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/CharlieAtkinson/reinforcement_learning_car"
        }
      ]
    },
    {
      image: require("./assets/images/saayaHealthLogo.webp"), // TODO: Replace with Uno detector screenshot
      projectName: "Uno Cheat Detector (University Project)",
      projectDesc:
        "Real-time computer vision referee engineered with YOLOv11 Nano and OpenCV, achieving 0.970 mAP@50 at 12–15 FPS on CPU. Uses a temporal debounce filter and deterministic state machine to validate card plays and flag rule violations.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/CharlieAtkinson/uno-cheat-detector"
        }
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"), // TODO: Replace with ROS 2 simulation screenshot
      projectName: "Multi-Agent Pursuit Simulation (University Project)",
      projectDesc:
        "Autonomous 4-agent pursuit simulation built in ROS 2 Humble using decentralised inter-node communication, 0.4s predictive lead-pursuit lookahead, and virtual repulsion fields. Awarded a First-Class grade.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/CharlieAtkinson/ros2-multi-agent-pursuit"
        }
      ]
    },
    {
      image: require("./assets/images/saayaHealthLogo.webp"), // TODO: Replace with Raycaster screenshot
      projectName: "2.5D Raycasting Engine",
      projectDesc:
        "Software-rendered 2.5D raycaster built from scratch in Python and NumPy. Refactored inner rendering loops into Numba JIT kernels (@njit), cutting frame render times by ~7x to hit 350+ FPS, complete with line-of-sight enemy AI and a 2D level editor.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/CharlieAtkinson/py-raycaster"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "Achievements & Qualifications",
  subtitle: "COMPETITIONS, AWARDS & CERTIFICATIONS",

  achievementsCards: [
    {
      title: "2nd Place - Robotics Residential",
      subtitle:
        "University of Southampton (2022) run by Smallpeice Trust and sponsored by Thales. Designed, built, and coded a fully autonomous robot.",
      image: require("./assets/images/SmallpeiceLogo.png"),
      imageAlt: "Smallpeice Trust Logo",
      footerLink: []
    },
    {
      title: "Bebras Elite Top 10%",
      subtitle:
        "Ranked in the top 10% nationally in the Elite category (2021), qualifying for the Oxford University Computing Challenge.",
      image: require("./assets/images/BebrasLogo.png"),
      imageAlt: "Bebras Logo",
      footerLink: []
    },
    {
      title: "CyberCenturion Participant",
      subtitle:
        "Competed twice in the 6-hour cyber security challenge finding vulnerabilities across Linux virtual machines.",
      image: require("./assets/images/CyberCenturionLogo.png"),
      imageAlt: "CyberCenturion Logo",
      footerLink: []
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle: "",
  displayMediumBlogs: "false",
  blogs: [],
  display: false // Set false to hide this section
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: "",
  talks: [],
  display: false // Set false to hide this section
};

// Podcast Section

const podcastSection = {
  title: "Podcast",
  subtitle: "",
  podcast: [],
  display: false // Set false to hide this section
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Download a copy of my CV",
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: "Contact Me",
  subtitle:
    "Hiring for a Junior Machine Learning Engineer role or want to chat about a project? Get in touch.",
  number: "07504331346",
  email_address: "charlie@charlesxatkinson.co.uk"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter",
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set true since you are seeking a graduate role in Machine Learning

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};