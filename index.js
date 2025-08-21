import React, { useEffect } from "react";

const FEATURES = [
  {
    title: "Tarifs abordables",
    desc: "Des terminaux à petit prix pour maximiser votre rentabilité.",
  },
  {
    title: "Technologie VivaWallet",
    desc: "Infrastructure fiable et sécurisée, acceptée dans toute l’Europe.",
  },
  {
    title: "Flexibilité",
    desc: "Location simple et professionnelle, avec commission partenaire.",
  },
];

export default function Home() {
  useEffect(() => {
    const contact = {
      email: "support@castrorent.com",
      phone: "+32477952152",
      city: "Bruxelles, Belgique",
    };

    const tests = [];

    const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact.email);
    tests.push({ name: "email format", pass: emailOk, details: contact.email });

    const phoneOk = contact.phone.trim().length > 6;
    tests.push({ name: "phone present", pass: phoneOk, details: contact.phone });

    const featuresOk = Array.isArray(FEATURES) && FEATURES.length >= 3;
    tests.push({ name: "features length >= 3", pass: featuresOk, details: String(FEATURES.length) });

    const allPass = tests.every(t => t.pass);
    if (allPass) {
      console.log("CastroRent self-checks: OK", tests);
    } else {
      console.warn("CastroRent self-checks: some checks failed", tests);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0c1525] text-white flex flex-col">
      <header className="w-full flex flex-col items-center py-8 border-b border-[#142036]">
        <img
          src="/LogoCastroRent.jpg"
          alt="Logo CastroRent"
          className="w-28 h-auto mb-3"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <h1 className="text-3xl font-bold tracking-wide">CastroRent</h1>
        <p className="text-gray-300 max-w-2xl px-4 mt-2">
          Location de terminaux de paiement VivaWallet – simples, abordables et rentables.
        </p>
        <a
          href="#contact"
          className="mt-5 inline-block bg-[#00bfff] text-black font-semibold px-6 py-3 rounded-xl shadow hover:opacity-90"
        >
          Nous contacter
        </a>
      </header>

      <section className="max-w-4xl mx-auto text-center py-12 px-5">
        <h2 className="text-2xl font-semibold mb-3">Pourquoi choisir CastroRent ?</h2>
        <p className="text-gray-300">
          Étudiant-indépendant basé à Bruxelles, je loue des terminaux modernes adaptés aux cafés,
          snacks, boutiques et commerces de proximité. Avec VivaWallet, vos paiements sont sécurisés et vos
          coûts optimisés.
        </p>
      </section>

      <section className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3 px-5 pb-12">
        {FEATURES.map((f, i) => (
          <div key={i} className="bg-[#16233a] rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
            <p className="text-gray-300">{f.desc}</p>
          </div>
        ))}
      </section>

      <section id="contact" className="max-w-3xl mx-auto w-full px-5 pb-16">
        <div className="bg-[#1a2235] rounded-2xl p-8 text-center shadow-xl">
          <h2 className="text-2xl font-semibold mb-2">Contact</h2>
          <p className="text-gray-300 mb-4">
            Intéressé par la location d’un terminal de paiement ? Contactez-moi directement.
          </p>
          <div className="space-y-1">
            <p>
              Email :{" "}
              <a href="mailto:support@castrorent.com" className="text-[#00bfff] font-semibold">
                support@castrorent.com
              </a>
            </p>
            <p>
              Téléphone : <span className="text-[#00bfff] font-semibold">+32477952152</span>
            </p>
            <p>Bruxelles, Belgique</p>
          </div>
          <a
            href="mailto:support@castrorent.com"
            className="inline-block mt-5 px-6 py-3 rounded-xl bg-[#00bfff] text-black font-semibold hover:opacity-90"
          >
            Demander des informations
          </a>
        </div>
      </section>

      <footer className="mt-auto text-center text-gray-400 text-sm py-8 bg-[#08101c]">
        © {new Date().getFullYear()} CastroRent – Tous droits réservés
      </footer>
    </div>
  );
}
