//Composant footer //
export default function Footer() {
    return (
        <footer className="bg-dark text-light mt-5 pt-5 pb-4">
            <div className="container">
                <div className="row g-4">
                    {/*colonne 1 coordonées + réseaux sociaux */}
                    <div className="col-12 col-md-4">
                        {/*Nom */}
                        <h6 className="fw-bold">John Doe</h6>
                        {/*Adresse */}
                        <address className="small m-0">
                            40 rue Laure Diebold<br/>
                            69009 Lyon, France<br/>
                            10 20 30 40 50<br/>
                            <a className="link-light text-decoration-none" href="mailto:john.doe@gmail.com">john.doe@gmail.com</a>
                        </address>
                        {/*Liens réseaux */}
                        <div className="mt-3 d-flex gap-3 fs-4">
                            {/*Github */}
                            <a href="https://github.com/" target="_blank" rel="noopener noreferrer nofollow" className="social-link">
                                <i className="bi bi-github"></i>
                            </a>
                            {/*X */}
                            <a href="https://x.com/" target="_blank" rel="noopener noreferrer nofollow" className="social-link">
                                <i className="bi bi-x"></i>
                            </a>
                            {/*Linkedin */}
                            <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer nofollow" className="social-link">
                                <i className="bi bi-linkedin"></i>
                            </a>
                        </div>
                    </div>
                    {/*Colonne 2 Liens de navigation */}
                    <div className="col-12 col-md-4">
                        <h6 className="fw-bold">Liens utiles</h6>
                        <ul className="list-unstyled small m-0">
                            <li><a className="footer-link" href="/"></a>Accueil</li>
                            <li><a className="footer-link" href="/services">Services</a></li>
                            <li><a className="footer-link" href="/portfolio">Portfolio</a></li>
                            <li><a className="footer-link" href="/contact">Me contacter</a></li>
                            <li><a className="footer-link" href="/mentions-legales"> Mentions légales</a></li>
                        </ul>
                    </div>
                    {/* Colonne 3 liens réalisations */}
                    <div className="col-12 col-md-4">
                        <h6 className="fw-bold">Mes derniéres réalisations</h6>
                        <ul className="list-unstyled small m-0">
                            <li><a className="footer-link" href="#" rel="nofollow">Fresh Food</a></li>
                            <li><a className="footer-link" href="#" rel="nofollow">Restaurant Akira</a></li>
                            <li><a className="footer-link" href="#" rel="nofollow">Espace bien-être</a></li>
                            <li><a className="footer-link" href="#" rel="nofollow">SEO</a></li>
                            <li><a className="footer-link" href="#" rel="nofollow">Création d'une API</a></li>
                            <li><a className="footer-link" href="#" rel="nofollow">Maquette d'un site</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
}