import React, {FC} from 'react';

import {Project} from "../../data/projects";

const ProjectCard: FC<{ project: Project }> = ({project}) => {
    return (
        <article className="portfolio-card h-100 d-flex flex-column">
            <div className="p-3 d-flex flex-column flex-grow-1 text-start">
                <h2 className="portfolio-card__title">{project.title}</h2>
                {project.context && <p className="portfolio-card__context">{project.context}</p>}
                <p className="flex-grow-1">{project.description}</p>
                <ul className="tech-list">
                    {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
                </ul>
                {project.repoUrl && (
                    <div className="mt-3">
                        <a className="card-link-btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                            Code source
                        </a>
                    </div>
                )}
            </div>
        </article>
    );
};

export default ProjectCard;
