import {FC} from 'react';

import SchemaGallery from "../components/common/SchemaGallery";
import {schemaGroups} from "../data/schemas";

const SchemasPage: FC = () => {
    return (
        <div className="page">
            <h1>Mes schémas d'analyse</h1>
            <p className="page-intro">Schémas réalisés lors de l'analyse de mes projets. Cliquez sur un schéma pour l'agrandir.</p>

            {schemaGroups.map(group => (
                <section key={group.project} className="schema-group">
                    <h2 className="section-title">{group.project}</h2>
                    <p className="page-intro">{group.context}</p>
                    <SchemaGallery schemas={group.schemas} />
                </section>
            ))}
        </div>
    );
};

export default SchemasPage;
