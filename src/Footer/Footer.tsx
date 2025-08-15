import { useContext } from "react";
import "./Footer.css";
import { AuthorshipContext } from "../Authorship";

export const Footer = () => {
  const { author, copyright, affiliation } = useContext(AuthorshipContext);
  return (
    <footer>
      <div className="flex-col gap-6 footer bg-gray-900 min-w-screen">
        <div className="flex justify-between">
          <h4>{author}</h4>
          <h4>
            {copyright.startYear}{" "}
            {copyright.endYear ? `- ${copyright.endYear}` : null}
          </h4>
        </div>
        <h4>{affiliation}</h4>
      </div>
    </footer>
  );
};
