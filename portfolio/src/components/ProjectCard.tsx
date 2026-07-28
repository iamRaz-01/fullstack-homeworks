import "./ProjectCard.css";

type ProjectCardProps = {
  title: string;
  description: string;
  technologies: string[];
};

function ProjectCard({
  title,
  description,
  technologies,
}: ProjectCardProps) {
  return (
    <div className="card">

      <div className="card-content">

        <h2>{title}</h2>

        <p>{description}</p>

        <div className="tags">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <a href="#">View Technical Case Study →</a>

      </div>

    </div>
  );
}

export default ProjectCard;