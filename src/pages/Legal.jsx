import {useEffect} from "react";

export default function Legal() {
    useEffect(() => {
        const meta = document.createElement("meta");
        meta.name = "robots";
        meta.content = "noindex";
        document.head.appenChild(meta); 
        return () => document.head.removeChild(meta);
    }, []);

    return (
        <section className="py-5">
            <div className="container">
                <h2 className="text-center mb-1">Mention légales</h2>
                <div className="divider mx-auto"></div>

                <div className="accodion mt-4" id="legalAcc">
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="h1">
                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#c1">
                                Hébergeur
                            </button>
                        </h2>
                        <div id="c2" className="accordion-collapse collapse" data-bs-parent="#legalAcc">
                            <div className="accordion-body">
                                <strong>alwaysdata</strong><br/>
                                91 Rue du Faubourg Saint-Honoré, 75008 Paris <br/>
                                <a href="https://alwaysdata.com" target="_blank" rel="noopener noreferrer nofollow">www.alwaysdata.com</a>
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item">
                        <h2 className="accordion-header" id="h3">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c3">
                                Crédits
                            </button>
                        </h2>
                        <div id="c3" className="accordion-collapse collapse" data-bs-parent="#legalAcc">
                            <div className="accordion-body">
                                Ce site a été réalisé par John Doe (CEF).<br/>
                                Images libres : <a href="https.//pixabay.com" target="_blank" rel="noopener noreferrer nofollow">Pixabay</a>.<br/>
                                Icônes : <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer nofollow">Bootstrap Icons</a>.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}