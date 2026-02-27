import React from "react";
import Githubdata from "../../assets/Githubdata.json";
import MacWindows from "./MacWindows";
import "./github.scss";

const GitCard = ({
  data = {
    id: 1,
    image: "",
    title: "",
    description: "",
    tags: [],
    repolink: "",
    demoLink: "",
  },
}) => {
  return (
    <div className="card">
      <img src={data.image} alt={data.title} />
      <h1>{data.title}</h1>
      <p className="description">{data.description}</p>
      <div className="tags">
        {data.tags.map((tag) => (
          <p className="tag">{tag}</p>
        ))}
      </div>

      <div className="links">
        <a href={data.repolink}>Repository</a>
        {data.demoLink && <a href={data.demoLink}>Demo Link</a>}{" "}
      </div>
    </div>
  );
};

const Github = ({ windowName, setWindowsState }) => {
  return (
    <MacWindows windowName={windowName} setWindowsState={setWindowsState}>
      <div className="card">
        {Githubdata.map((project) => {
          return <GitCard data={project} />;
        })}
      </div>
    </MacWindows>
  );
};

export default Github;
