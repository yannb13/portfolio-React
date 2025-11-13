import {useEffect, useState} from "react";

export default function Home() {
    const [gh, setGh] = useState(null);

    useEffect(() => {
        let ignore = false;
        fetch("https://api.github.com/users/github-john-doe")
            .then((r) => (r.ok ? r.json() : Promise.reject()))
            .then((data) => { if (!ignore) setGh(data); })
            .catch(() => setGh(null));
        return () => {ignore = true;};
    }, []);

    return (
        <>
            <section className="hero d-flex align-items-center text-center text-white" role="img" aria-label="Développeur au travail devant plusieurs écrans">
                <div className="container">
                    <h1 className="display-4 fw-bold">Bonjour, je suis John Doe</h1>
                    <h2 className="h3 fw-semibold mb-4">Développeur web full stack</h2>
                    <button className="btn btn-primary btn-lg" data-bs-toggle="modal" data-bs-target="#aboutModal">En savoir plus</button>
                </div>
            </section>
            <section className="py-5">
                <div className="container">
                    <div className="row g-4">
                        <div className="col-12 col-lg-6">
                            <div className="card shadow-sm">
                                <div className="card-body">
                                    <h3 className="h5">À propos</h3>
                                    <p className="mb-0">
                                        Développeur passionné par le web moderne, j'accompagne mes clients de l'idée au déploiement 
                                        avec une approche pragmatique et SEO-friendly
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="col-12 col-lg-6">
                            <div className="card shadow-sm">
                                <div className="card-body">
                                    <h3 className="h5">Mes compétences</h3>
                                    {[
                                        {label: "HTML5", value: 50, color: "danger"},
                                        {label: "CSS", value: 80, color: "primary"},
                                        {label: "JavaScript", value: 70, color: "warning"},
                                        {label: "PHP", value:60, color: "success"},
                                        {label: "React", value: 50, color: "info"},
                                    ].map(({ label, value, color }) => (
                                        <div key={label} className="mb-3">
                                            <div className="d-flex justify-content-between">
                                                <span>{label}</span><span className="text-muted">{value}%</span>
                                            </div>
                                            <div className="progress" role="progressbar" aria-label={label}>
                                                <div className={`progress-bar bg-${color}`} style={{ width: `${value}%` }}/>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="modal fade" id="aboutModal" tabIndex={-1} aria-hidden="true">
                <div className="modal-dialog modal-lg modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Mon profil Github</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
                        </div>
                        <div className="modal-body">
                            {gh ? (
                                <div className="row g-4 align-items-center">
                                    <div className="col-12 col-md-auto">
                                        <img src={gh.avatar_url} alt="Avatar Github" className="rounded" width="160" height="160"/>
                                    </div>
                                    <div className="col">
                                        <p className="mb-2"><i className="bi bi-person me-2"/>
                                            <a href={gh.html_url} target="_blank" rel="noopener noreferrer nofollow">{gh.name || gh.login}</a>
                                        </p>
                                        {gh.bio && <p className="text-muted mb-2"><i className="bi bi-journal-text me-2"/>{gh.bio}</p>}
                                        <hr/>
                                        <p className="mb-1"><i className="bi bi-journals me-2"/>Repositories : {gh.public_repos}</p>
                                        <p className="mb-1"><i className="bi bi-people me-2"/>Followers : {gh.followers}</p>
                                        <p className="mb-0"><i className="bi bi-person-check me-2"/>Following : {gh.following}</p>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-muted m-0">Impossible de récupérer les information Github pour le moment.</p>
                            )}
                        </div>
                        <div className="modal-footer">
                            <button className="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}