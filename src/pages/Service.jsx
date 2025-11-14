//page Services//
export default function Services() {
  const items = [
    {
      icon: "bi-pencil",
      title: "UX Design",
      text: "l'UX Design est une dicipline qui consiste à concevoir des produits (site web, applications mobiles, logiciels, objets connectés, etc.) en plaçant l'utilisateur au centre des préocupations. L'objectif est de rendre l'expérience utilisateur la plus fluide et agréable possible",
    },
    {
      icon: "bi-code-slash",
      title: "Développement web",
      text: "Le développement de sites web consiste à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Bootstrap, React, Angular, etc.).",
    },
    {
      icon: "bi-search",
      title: "Référencement",
      text: "Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, etc.). L'objectif est d'attirer un maximum de visiteurs qualifiés sur le site.",
    },
  ];

    return (
        <section className="services-page">
            {/* --- Bannière plein écran --- */}
            <div className="services-banner" style={{ backgroundImage: "url('/images/banner.jpg')",}}></div>

            <div className="container py-5">
                {/* --- Titre + divider collé --- */}
                <h2 className="text-center mb-1">Mon offre de services</h2>
                <div className="title-divider mx-auto mb-3"></div>
                <p className="text-center text-muted mb-5">
                    Voici les prestations sur lesquelles je peux intervenir
                </p>

                {/* --- Cartes Bootstrap --- */}
                <div className="row g-4">
                    {items.map((s, i) => (
                        <div className="col-12 col-md-6 col-lg-4" key={i}>
                            <div className="card service-card h-100 text-center p-4">
                                <div className="service-icon mb-3">
                                 <i className={`bi ${s.icon}`} aria-hidden="true"></i>
                                </div>
                                <h3 className="h5 mb-2 fw-semibold">{s.title}</h3>
                                <p className="text-muted mb-0">{s.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

