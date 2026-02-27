import React from "react";
import MacWindows from "./MacWindows";
import Terminal from "react-console-emulator";

const Cli = ({ windowName, setWindowsState }) => {
  const commands = {
    echo: {
      description: "Echo a passed String.",
      usage: "echo <string>",
      fn: (...args) => args.join(" "),
    },
    about: {
      description: "About me and this portfolio.",
      usage: "about",
      fn: () =>
        "Hi! I'm Arpit Vasava, a full-stack developer passionate about building amazing web experiences. This is my interactive portfolio.",
    },
    projects: {
      description: "List of my projects.",
      usage: "projects",
      fn: () =>
        "1. GitHub Explorer - Real-time GitHub user stats\n2. Spotify Integration - Music discovery app\n3. Personal Portfolio - This portfolio you're looking at!",
    },
    skills: {
      description: "My technical skills.",
      usage: "skills",
      fn: () =>
        "Frontend: React, JavaScript, HTML, CSS, SCSS\nBackend: Node.js, Express\nTools: Git, Vite, ESLint\nDatabases: MongoDB",
    },
    experience: {
      description: "Work experience.",
      usage: "experience",
      fn: () =>
        "Frontend Developer | XYZ Company (2022-Present)\n- Built responsive web applications with React\n- Optimized performance and improved UX\n\nJunior Developer | ABC Corp (2021-2022)\n- Maintained legacy codebase\n- Fixed bugs and added new features",
    },
    contact: {
      description: "Contact information.",
      usage: "contact",
      fn: () =>
        "Email: arpit@example.com\nGitHub: github.com/arpitvasava\nLinkedIn: linkedin.com/in/arpitvasava",
    },
  };

  const welcomeMessage =
    "Welcome to Arpit's Interactive Portfolio CLI!\n" +
    "Type 'help' to see all available commands.\n" +
    "Try: about, projects, skills, experience, contact\n";

  return (
    <MacWindows windowName={windowName} setWindowsState={setWindowsState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={welcomeMessage}
          promptLabel={"arpitvasava:~$"}
          promptLabelStyle={{ color: "#00ff00" }}
        />
      </div>
    </MacWindows>
  );
};

export default Cli;
