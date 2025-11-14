//page portfolio//
export default function Portfolio() {
  //liste des projets affichés//
    const projects = [
    {
      title: "Fresh Food",
      tech: "PHP · MySQL",
      img: "/images/portfolio/fresh-food.jpg",
      url: "#",
    },
    {
      title: "Restaurant Akira",
      tech: "WordPress",
      img: "/images/portfolio/restaurant-japonais.jpg",
      url: "#",
    },
    {
      title: "Espace bien-être",
      tech: "Laravel",
      img: "/images/portfolio/espace-bien-etre.jpg",
      url: "#",
    },
    {
      title: "SEO",
      tech: "Outils SEO",
      img: "/images/portfolio/seo.jpg",
      url: "#",
    },
    {
      title: "Création d’une API",
      tech: "PHP · Symfony",
      img: "/images/portfolio/coder.jpg",
      url: "#",
    },
    {
      title: "Maquette d’un site",
      tech: "Figma",
      img: "/images/portfolio/screens.jpg",
      url: "#",
    },
  ];

    return (
        <section className="portfolio-page">
            {/* bannière plein largeur */}
            <div className="portfolio-banner" style={{ backgroundImage: "url('/images/banner.jpg')" }} aria-hidden="true"/>
            <div className="container py-5">
                {/*En-tête de section: titre */}
                <h2 className="text-center mb-1">Portfolio</h2>
                <div className="title-divider mx-auto mb-3"></div>
                <p className="text-center text-muted mb-5">
                    Voici quelques-unes de mes réalisations.
                </p>
                {/* 1/2/3 colonnes selon la largeur */}
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
                    {projects.map((p, i) => (
                        <div className="col" key={i}>
                            <div className="card portfolio-card h-100">
                                <img src={p.img} alt={p.title} className="card-img-top" onError={(e) => {
                                    // fallback si image manquante //
                                    e.currentTarget.src = `https://picsum.photos/seed/p${i}/600/400`; }}
                                />
                                <div className="card-body d-flex flex-column">
                                    <h3 className="h5 mb-2">{p.title}</h3>
                                    <p className="text-muted small mb-3">Réalisé avec {p.tech}</p>
                                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline-primary btn-sm mt-auto align-self-start">Voir le site</a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
