import { useParams } from "react-router-dom";
import ProjectTraining from "./projecttraining";
import Internship from "./internship";
import Careers from "./careers";
import NotFound from "./notfound";

const pages = {
  "project-training": ProjectTraining,
  internship: Internship,
  careers: Careers,
};

const Apply = () => {
  const { slug } = useParams();
  const Page = pages[slug];

  if (Page) return <Page />;

  return <NotFound />;
};

export default Apply;
