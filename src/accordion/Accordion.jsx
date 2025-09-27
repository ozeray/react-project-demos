import { useState } from "react";
import { content } from "./content";
import "./style.css";

const Accordion = () => {
  const [visibility, setVisibility] = useState(
    new Array(content.length).fill(false)
  );
  const handleClick = (i) => {
    setVisibility(visibility.map((v, index) => (index === i ? !v : v)));
  };
  return (
    <div className="container">
      {content.map((c, i) => (
        <section key={i} className="accordion">
          <h3 onClick={() => handleClick(i)}>
            {c.title}
            <div>{visibility[i] ? "-" : "+"}</div>
          </h3>
          {visibility[i] && <p>{c.description}</p>}
        </section>
      ))}
    </div>
  );
};

export default Accordion;
