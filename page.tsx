"use client";

import { useState } from "react";

const products = [
  { name: "Classic", detail: "Une carte simple pour les usages du quotidien.", price: "25 € / an", color: "orange" },
  { name: "My Card", detail: "Une carte personnalisable avec plusieurs couleurs.", price: "25 € / an", color: "rainbow" },
  { name: "Metal", detail: "Une finition élégante pour une présentation premium.", price: "Offre de démonstration", color: "metal" },
  { name: "Virtuelle", detail: "Une représentation de carte au format numérique.", price: "Démo", color: "dark" },
];

function CardArt({ variant = "orange", small = false }: { variant?: string; small?: boolean }) {
  return <div className={`bank-card ${variant} ${small ? "small" : ""}`} aria-label="Illustration fictive de carte">
    <div className="chip"><i /><i /><i /><i /></div>
    <div className="contactless">)))</div>
    <div className="card-brand"><span className="brand-symbol">≋</span> NICKEL <small>CARTE FICTIVE</small></div>
    {!small && <div className="card-number">0000&nbsp; 0000&nbsp; 0000&nbsp; 0000</div>}
    <div className="card-bottom"><span>CARTE DE DÉMONSTRATION</span><span className="master"><b /> <b /></span></div>
  </div>;
}

export default function Home() {
  const [active, setActive] = useState("Accueil");
  const [notice, setNotice] = useState("");

  function demoSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotice("Ceci est une maquette : aucune donnée n’a été envoyée, enregistrée ou vérifiée.");
  }

  return <main>
    <div className="demo-ribbon">PROTOTYPE NON OFFICIEL · DÉMONSTRATION UNIQUEMENT · NE SAISISSEZ AUCUNE DONNÉE RÉELLE</div>
    <header className="topbar">
      <a className="logo" href="#accueil"><span className="brand-symbol">≋</span><span>NICKEL<small>MAQUETTE</small></span></a>
      <nav>
        {["Accueil", "Carte", "Connexion", "Offres"].map(item =>
          <button key={item} className={active === item ? "nav-active" : ""} onClick={() => { setActive(item); document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); }}>{item}</button>
        )}
      </nav>
      <a className="top-cta" href="#offres">Découvrir</a>
    </header>

    <section className="hero" id="accueil">
      <div className="hero-copy">
        <span className="eyebrow">UN PARCOURS EN LIGNE · VERSION DÉMO</span>
        <h1>Votre espace,<br /><em>en toute simplicité.</em></h1>
        <p>Une reproduction illustrative du parcours présenté dans vos captures, conçue comme prototype de navigation.</p>
        <div className="hero-actions"><a className="button primary" href="#carte">Voir la carte</a><a className="button secondary" href="#connexion">Voir le formulaire</a></div>
        <p className="micro-note">Aucun service bancaire réel n’est fourni par cette page.</p>
      </div>
      <div className="hero-visual"><div className="orange-orb" /><CardArt /></div>
    </section>

    <section className="section card-section" id="carte">
      <div className="section-heading"><span className="eyebrow">APERÇU DE LA CARTE</span><h2>Un design reconnaissable.</h2><p>Illustration originale à titre de démonstration, sans numéro ni moyen de paiement valide.</p></div>
      <div className="card-showcase"><CardArt /><div className="card-caption"><span className="dot" /> Carte de démonstration <span className="caption-line" /></div></div>
    </section>

    <section className="section login-section" id="connexion">
      <div className="login-intro"><span className="eyebrow">ESPACE DE DÉMONSTRATION</span><h2>Connexion à votre espace.</h2><p>Cette interface reproduit uniquement l’apparence générale du formulaire. Les champs sont fictifs et ne communiquent avec aucun serveur.</p>
      <div className="safe-note"><b>Important</b><br />N’utilisez pas votre vrai nom, identifiant, mot de passe ou code bancaire.</div></div>
      <form className="login-card" onSubmit={demoSubmit}>
        <div className="form-brand"><span className="brand-symbol">≋</span> NICKEL <small>MAQUETTE</small></div>
        <label>Nom de démonstration<input type="text" placeholder="Exemple : Alex Démo" autoComplete="off" /></label>
        <label>Identifiant fictif<input type="text" placeholder="DEMO-0000" autoComplete="off" /></label>
        <label>Code fictif<input type="text" placeholder="Ne saisissez aucun vrai code" autoComplete="off" /></label>
        <button className="button primary submit" type="submit">Tester l’interface</button>
        {notice && <p className="notice" role="status">{notice}</p>}
        <p className="form-foot">Simulation locale uniquement · Aucun envoi de formulaire.</p>
      </form>
    </section>

    <section className="section offers-section" id="offres">
      <div className="section-heading light"><span className="eyebrow">COLLECTION FICTIVE</span><h2>Choisissez votre style.</h2><p>Cartes illustratives de démonstration, sans souscription ni paiement.</p></div>
      <div className="product-grid">{products.map((p) => <article className="product" key={p.name}><CardArt variant={p.color} small /><h3>{p.name}</h3><p>{p.detail}</p><strong>{p.price}</strong><a href="#carte">Voir l’illustration ↗</a></article>)}</div>
    </section>

    <footer><div className="footer-logo"><span className="brand-symbol">≋</span> NICKEL <small>MAQUETTE NON OFFICIELLE</small></div><p>Prototype graphique indépendant · Aucun lien avec un établissement bancaire.</p><span>© 2026 — Démonstration d’interface</span></footer>
  </main>;
}
