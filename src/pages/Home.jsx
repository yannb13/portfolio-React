import React, { useEffect, useState } from "react";

export default function Home() {
  // --------- Compétences ----------
  const skills = [
    { label: "HTML",      value: 50, color: "danger"  },
    { label: "CSS",       value: 80, color: "info" },
    { label: "JavaScript", value: 70, color: "warning" },
    { label: "PHP",        value: 60, color: "success" },
    { label: "React",      value: 50, color: "primary"    },
  ];

  // --------- Données GitHub pour la modale ----------
  const username = "github-john-doe";
  const [gh, setGh] = useState(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${username}`)
      .then((r) => r.json())
      .then((data) => setGh(data))
      .catch(() =>
        setGh({
          name: "John Doe",
          html_url: "https://github.com/",
          avatar_url: "/images/john-doe-about.jpg",
          location: "",
          bio:
            "As we all know, John Doe's identity is unknown. I just wanted to contribute without being known.",
          public_repos: 1,
          followers: 16,
          following: 0,
        })
      );
  }, []);

  const name      = gh?.name ?? "John Doe";
  const profile   = gh?.html_url ?? "https://github.com/";
  const avatar    = gh?.avatar_url ?? "/images/john-doe-about.jpg";
  const location  = gh?.location ?? "";
  const bio       = gh?.bio ??
    "As we all know, John Doe's identity is unknown. I just wanted to contribute without being known.";
  const repos     = gh?.public_repos ?? 1;
  const followers = gh?.followers ?? 16;
  const following = gh?.following ?? 0;

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        className="hero d-flex align-items-center justify-content-center text-center text-white" style={{ backgroundImage: "url('/images/hero-bg.jpg')", backgroundSize: "cover", backgroundPosition: "center", height: "100vh",}}>
        <div>
          <h1 className="display-4 fw-bold">Bonjour, je suis John Doe</h1>
          <h2 className="h3 fw-semibold mb-4">Développeur web full stack</h2>
          <button className="btn btn-danger btn-lg" data-bs-toggle="modal" data-bs-target="#aboutModal">En savoir plus</button>
        </div>
      </section>

      {/* ===== À PROPOS + COMPÉTENCES ===== */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* À propos : image AU-DESSUS du texte sur tous les écrans */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h3 className="h5 fw-semibold mb-1">À propos</h3>
                  <div className="title-divider"></div>

                  <img src="/images/john-doe-about.jpg" alt="John Doe au travail" className="img-fluid rounded w-100 mb-3"/>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc hendrerit at est eget aliquet. Ut consectetur, lectus
                    et lacinia porttitor, metus lectus faucibus risus, a.
                  </p>
                  <p className="mb-0">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Nunc hendrerit at est eget aliquet. Ut consectetur, lectus
                    et lacinia porttitor, metus lectus faucibus risus, a.
                  </p>
                </div>
              </div>
            </div>

            {/* Compétences */}
            <div className="col-12 col-lg-6">
              <div className="card shadow-sm h-100">
                <div className="card-body">
                  <h3 className="h5 fw-semibold mb-1">Mes compétences</h3>
                  <div className="title-divider"></div>

                  {skills.map(({ label, value, color }) => (
                    <div key={label} className="mb-3">
                      <div className="d-flex justify-content-between small mb-1">
                        <span>{label}</span>
                        <span className="text-muted">{value}%</span>
                      </div>
                      <div className="progress progress-thin" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
                        <div className={`progress-bar bg-${color}`} style={{ width: `${value}%` }}/></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MODALE (intégrée à Home) ===== */}
      <div className="modal fade" id="aboutModal" tabIndex={-1} aria-labelledby="aboutModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered">
          <div className="modal-content bg-dark text-light">
            <div className="modal-header border-0">
              <h5 className="modal-title" id="aboutModalLabel">Mon profil GitHub</h5>
              <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Fermer"/>
            </div>

            <div className="modal-body">
              <div className="row g-4">
                {/* Avatar */}
                <div className="col-12 col-md-5 text-center">
                  <img src={avatar} alt={name} className="img-fluid rounded" style={{ maxHeight: 250, objectFit: "cover" }}/>
                </div>

                {/* Infos + lignes séparatrices */}
                <div className="col-12 col-md-7">
                  <div className="d-flex align-items-center pb-2">
                    <i className="bi bi-person me-2" />
                    <a href={profile} target="_blank" rel="noopener noreferrer" className="link-light text-decoration-none fw-semibold">{name}</a>
                  </div>
                  <hr className="my-2 opacity-25" />
                  <div className="d-flex align-items-center pb-2">
                    <i className="bi bi-geo-alt me-2" />
                    <span className="text-light-50">{location || " "}</span>
                  </div>
                  <hr className="my-2 opacity-25" />
                  <div className="d-flex pb-2">
                    <i className="bi bi-info-circle me-2 mt-1" />
                    <p className="mb-0 small">{bio}</p>
                  </div>
                  <hr className="my-2 opacity-25" />
                  <div className="d-flex align-items-center justify-content-between pb-2">
                    <span><i className="bi bi-box-seam me-2" />Repositories</span>
                    <span className="small">{repos}</span>
                  </div>
                  <hr className="my-2 opacity-25" />
                  <div className="d-flex align-items-center justify-content-between pb-2">
                    <span><i className="bi bi-people me-2" />Followers</span>
                    <span className="small">{followers}</span>
                  </div>
                  <hr className="my-2 opacity-25"/>
                  <div className="d-flex align-items-center justify-content-between">
                    <span><i className="bi bi-person-check me-2" />Following</span>
                    <span className="small">{following}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer border-0">
              <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Fermer</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
