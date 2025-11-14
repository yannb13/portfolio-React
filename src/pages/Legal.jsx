//page mentions légales//
import { useEffect } from "react";

export default function Legal() {
    useEffect(() => {
        // Ajoute <meta name="robots" content="noindex">//
        const meta = document.createElement("meta");
        meta.name = "robots";
        meta.content = "noindex";
        document.head.appendChild(meta);

        // Nettoyage au démontage//
        return () => {
            if (meta.parentNode) {
                meta.parentNode.removeChild(meta);
            }
        };
    }, []);

    return (
        <section className="py-5">
            <div className="container">
                {/*Titre de la page*/}
                <h2 className="text-center mb-1">Mentions légales</h2>
                <div className="divider mx-auto"></div>

                <div className="accordion mt-4" id="legalAcc">  
                    {/* Éditeur du site */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="h1">
                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#c1" aria-expanded="true" aria-controls="c1">Éditeur du site</button>
                        </h2>
                        <div id="c1" className="accordion-collapse collapse show" data-bs-parent="#legalAcc" aria-labelledby="h1">
                            <div className="accordion-body">
                                <strong>John Doe</strong> <br/>
                                <i class="bi bi-map"> 40 rue Laure Diebold,</i><br/>
                                <i class="bi bi-geo-alt"> 69009 Lyon, France</i><br/>
                                <i class="bi bi-telephone"> 10 20 30 40 50</i><br/>
                                <i class="bi bi-envelope"> john.doe@gmail.com</i>
                            </div>
                        </div>
                    </div>
                    {/* Hébergeur */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="h2">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c2" aria-expanded="false" aria-controls="c2">Hébergeur</button>
                        </h2>
                        <div id="c2" className="accordion-collapse collapse" data-bs-parent="#legalAcc" aria-labelledby="h2">
                            <div className="accordion-body">
                                <strong>alwaysdata</strong> <br />
                                91 Rue du Faubourg Saint-Honoré, 75008 Paris <br />
                                <i class="bi bi-globe2"><a href="https://www.alwaysdata.com" target="_blank" rel="noopener noreferrer nofollow"> www.alwaysdata.com</a></i>
                            </div>
                        </div>
                    </div>
                    {/* Crédits */}
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="h3">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c3" aria-expanded="false" aria-controls="c3">Crédits</button>
                        </h2>
                        <div id="c3" className="accordion-collapse collapse" data-bs-parent="#legalAcc" aria-labelledby="h3">
                            <div className="accordion-body">
                                Ce site a été réalisé par John Doe (CEF). <br />
                                Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site {" "}
                                <a href="https://pixabay.com" target="_blank" rel="noopener noreferrer nofollow">Pixabay</a>. <br />
                                La favicon de ce site a été fournie par :{" "}<a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer nofollow">Bootstrap Icons</a>.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
