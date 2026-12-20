import {FC, useEffect, useState} from 'react';

import {Schema} from "../../data/schemas";

/** Grille de schémas ; un clic agrandit le schéma. */
const SchemaGallery: FC<{ schemas: Schema[] }> = ({schemas}) => {
    const [selected, setSelected] = useState<Schema | null>(null);

    useEffect(() => {
        if (!selected) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setSelected(null);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [selected]);

    return (
        <>
            <div className="row g-4">
                {schemas.map(schema => (
                    <div key={`${schema.type}-${schema.title}`} className="col-12 col-md-6 col-lg-4">
                        <button className="portfolio-card schema-card h-100" onClick={() => setSelected(schema)}>
                            <img className="card-media schema-thumb" src={schema.image} alt={`Aperçu : ${schema.type}, ${schema.title}`} />
                            <div className="p-3 text-start">
                                <ul className="tech-list mb-2"><li>{schema.type}</li></ul>
                                <h3 className="portfolio-card__title">{schema.title}</h3>
                                <p className="mb-0">{schema.description}</p>
                            </div>
                        </button>
                    </div>
                ))}
            </div>

            {selected && (
                <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
                    <div className="lightbox__content">
                        <img className="lightbox__image" src={selected.image} alt={`${selected.type} : ${selected.title}`} />
                        <p className="mt-3 mb-2">{selected.type} — {selected.title}. Appuyez sur Échap ou cliquez pour fermer.</p>
                        <a
                            className="card-link-btn"
                            href={selected.image}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={event => event.stopPropagation()}
                        >
                            Ouvrir en taille réelle
                        </a>
                    </div>
                </div>
            )}
        </>
    );
};

export default SchemaGallery;
