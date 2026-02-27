import React from "react";
import MacWindow from "./MacWindows";
import "./resume.scss";

const Resume = ({ windowName, setWindowsState }) => {
  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
      <div className="resume-windows">
        <embed src="/resume.pdf" type="application/pdf"></embed>
      </div>
    </MacWindow>
  );
};

export default Resume;
