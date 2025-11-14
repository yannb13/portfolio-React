// page: contact //
export default function Contact() {
  return (
    <section className="py-5">
      <div className="container">
        {/*titre et introduction*/}
        <h2 className="text-center mb-1">Contact</h2>
        <div className="divider mx-auto"></div>

        <p className="text-center text-muted mb-4">
          Pour me contacter en vue d'une collaboration, merci de remplir le formulaire de contact.
        </p>
        {/*contenu principal en 2 colonnes (gauche formulaire, droite coordonnées) */}
        <div className="row g-4">
          {/* Formulaire */}
          <div className="col-12 col-lg-7">
            <div className="card shadow-sm">
              <div className="card-header fw-semibold">Formulaire de contact</div>
              <div className="card-body">
                <form onSubmit={(e) => e.preventDefault()} noValidate>
                  <div className="row g-3">
                    {/*Champs nom */}
                    <div className="col-12">
                      <input className="form-control" type="text" placeholder="Votre nom" autoComplete="name" required />
                    </div>
                    {/*Champs Email */}
                    <div className="col-12">
                      <input className="form-control" type="email" placeholder="Votre adresse email" autoComplete="email" required />
                    </div>
                    {/*Champ téléphone */}
                    <div className="col-12">
                      <input className="form-control" type="tel" placeholder="Votre numéro de téléphone" autoComplete="tel" required />
                    </div>
                    {/*Champ sujet */}
                    <div className="col-12">
                      <input className="form-control" type="text" placeholder="Sujet" required />
                    </div>
                    {/*Champ message */}
                    <div className="col-12">
                      <textarea className="form-control" rows="6" placeholder="Votre message" required />
                    </div>
                    {/*Bouton d'envoie */}
                    <div className="col-12">
                      <button type="submit" className="btn btn-primary">Envoyer</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Coordonnées */}
          <div className="col-12 col-lg-5">
            <div className="card shadow-sm h-100">
              <div className="card-header fw-semibold">Mes coordonnées</div>
              <div className="card-body">
                {/*Coordonées personnelles */}
                <p className="bi bi-person mb-2"> John Doe</p>
                <p className="mb-2">
                  <i className="bi bi-geo-alt me-2"></i>
                  40 rue Laure Diebold, 69009 Lyon, France
                </p>
                <p className="mb-2">
                  <i className="bi bi-telephone me-2"></i>
                10 20 30 40 50
                </p>
                <p className="mb-3">
                  <i className="bi bi-envelope me-2"></i>
                  john.doe@gmail.com
                </p>

                <div className="ratio ratio-16x9">
                  <iframe
                        title="Google Map Lyon 9"
                        src="https://www.google.com/maps?q=40%20rue%20Laure%20Diebold%2069009%20Lyon&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </section>
  );
}
