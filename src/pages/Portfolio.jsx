export default function Portfolio() {
    const projects = [
        {title: "Fresh Food", tech: "PHP . MySQL"},
        {title: "Restaurant Akira", tech: "WordPress"},
        {title: "Espace bien-être", tech: "Lavarel"},
        {title: "SEO", tech: "Outils SEO"},
        {title: "Création d'une API", tech:"PHP . Symfony"},
        {title: "Maquette d'un site", tech: "Figma"},
    ];
    return (
        <section className="py-5">
            <div className="container">
                <div className="banner mb-4" aria-hidden="true"></div>
                <h2 className="text-center mb-2">Portfolio</h2>
                <p className="text-center text-muted mb-4">Voici quelques-unes de mes réalisations.</p>
                <div className="row g-4">
                    {projects.map((p, i) => (
                        <div className="col-12 col-md-6 col-lg-4" key={i}>
                            <div className="card portofolio-card h-100">
                                <img src={`https//picsum.photos/seed/p${i}/600/400`} className="card-img-top" alt="{p.title}"/>
                                <div className="card-body d-flex flex-column">
                                    <h3 className="h5">{p.title}</h3>
                                    <p className="text-muted small">Réalisé avec {p.tech}</p>
                                    <button type="button" className="btn btn-primary mt-auto">Voir le site</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}