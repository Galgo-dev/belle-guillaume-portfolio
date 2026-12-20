import {FC} from 'react';
import {Link, useParams} from "react-router-dom";

import NotFoundPage from "./NotFoundPage";
import SchemaGallery from "../components/common/SchemaGallery";
import {webProjects} from "../data/projects";
import {schemaGroups} from "../data/schemas";

const ProjectDetailPage: FC = () => {
    const {slug} = useParams();
    const project = webProjects.find(candidate => candidate.slug === slug);
    if (!project) return <NotFoundPage />;

    // Les schémas d'un projet sont ceux du groupe qui porte le même titre dans data/schemas.ts.
    const schemas = schemaGroups.find(group => group.project === project.title)?.schemas;

    return (
        <div className="page text-start">
            <Link className="card-link-btn" to="/webSite">← Tous les projets</Link>
            <h1 className="mt-4">{project.title}</h1>
            {project.context && <p className="portfolio-card__context">{project.context}</p>}
            <ul className="tech-list mb-4">
                {project.technologies.map(tech => <li key={tech}>{tech}</li>)}
            </ul>

            {(project.details ?? [project.description]).map(paragraph => <p key={paragraph}>{paragraph}</p>)}

            {project.repoUrl && (
                <a className="card-link-btn" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                    Code source
                </a>
            )}

            {schemas && (
                <section className="mt-5">
                    <h2 className="section-title mb-4">Schémas</h2>
                    <SchemaGallery schemas={schemas} />
                </section>
            )}
        </div>
    );
};

export default ProjectDetailPage;
