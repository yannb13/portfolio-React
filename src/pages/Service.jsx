export default function Services() {
    const items = [
        {title: "UX Design", text: "Concevoir des interfaces utiles et agréables."},
        {title: "Développement web", text: "Sites performants avec frameworks modernes."},
        {title: "Référencement", text: "Optimisation SEO pour gagner en visibilité."},
    ];
    return (
        <section className="py-5">
            <div className="container">
                <div className="banner mb-4" aria-hidden="true"></div>
                <h2 className="text-center mb-2">Mon offre de services</h2>
                <div className="divider mx-auto"></div>
                <p className="text-center text-muted mb-4">Voici les prestations sur lesquelles je peux intervenir</p>
                <div className="row g-4">
                    {items.map((s, i) => (
                        <div className="col-12 col-md-6 col-lg-4" key={i}>
                            <div className="card-service-card h-100 text-center p-3">
                                <div className="display-6 mb-2"><i className="bi bi-pencil"/></div>
                                <h3 className="h5">{s.title}</h3>
                                <p className="mb-0">{s.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}