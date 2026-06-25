import { useState } from "react";

const consultationsFictives = [
  {
    id: 1,
    patient: "Rakoto Jean",
    date: "2026-06-24",
    heure: "08:30",
    motif: "Douleurs abdominales persistantes",
    status: "terminée",
    symptomes: "Douleurs épigastriques, nausées le matin",
    prescription: "Oméprazole 20mg — 1 cp/jour pendant 14 jours",
    recommandations: "Éviter les aliments épicés, revenir si aggravation",
  },
  {
    id: 2,
    patient: "Rasoa Marie",
    date: "2026-06-24",
    heure: "09:15",
    motif: "Suivi tension artérielle",
    status: "en cours",
    symptomes: "Céphalées, vertiges occasionnels",
    prescription: "Amlodipine 5mg — 1 cp/jour",
    recommandations: "Contrôle dans 3 semaines, régime hyposodé",
  },
  {
    id: 3,
    patient: "Andry Paul",
    date: "2026-06-24",
    heure: "10:00",
    motif: "Fièvre et toux depuis 4 jours",
    status: "en attente",
    symptomes: "",
    prescription: "",
    recommandations: "",
  },
  {
    id: 4,
    patient: "Volatiana Clara",
    date: "2026-06-23",
    heure: "14:00",
    motif: "Contrôle post-opératoire",
    status: "terminée",
    symptomes: "Cicatrice propre, légère rougeur périphérique",
    prescription: "Bétadine locale 2x/jour",
    recommandations: "Retirer les fils dans 5 jours",
  },
];

const statusConfig = {
  terminée: { label: "Terminée", color: "#16a34a", bg: "#f0fdf4", border: "#bbf7d0" },
  "en cours": { label: "En cours", color: "#d97706", bg: "#fffbeb", border: "#fde68a" },
  "en attente": { label: "En attente", color: "#6366f1", bg: "#eef2ff", border: "#c7d2fe" },
};

export default function Consultations() {
  const [selected, setSelected] = useState(null);
  const [filtreStatus, setFiltreStatus] = useState("tous");
  const [recherche, setRecherche] = useState("");

  const filtrées = consultationsFictives.filter((c) => {
    const matchStatus = filtreStatus === "tous" || c.status === filtreStatus;
    const matchRecherche =
      c.patient.toLowerCase().includes(recherche.toLowerCase()) ||
      c.motif.toLowerCase().includes(recherche.toLowerCase());
    return matchStatus && matchRecherche;
  });

  const consultation = consultationsFictives.find((c) => c.id === selected);

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ flex: 1, padding: "32px", maxWidth: selected ? "55%" : "100%" }}>
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ margin: 0, fontSize: "22px", fontWeight: 600, color: "#0f172a" }}>Consultations</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: "14px" }}>
            {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Rechercher un patient ou un motif..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            style={{
              flex: 1,
              minWidth: "200px",
              padding: "10px 14px",
              borderRadius: "10px",
              border: "1px solid #e2e8f0",
              fontSize: "14px",
              outline: "none",
              background: "#fff",
              color: "#0f172a",
            }}
          />
          {["tous", "en attente", "en cours", "terminée"].map((s) => (
            <button
              key={s}
              onClick={() => setFiltreStatus(s)}
              style={{
                padding: "10px 16px",
                borderRadius: "10px",
                border: "1px solid",
                borderColor: filtreStatus === s ? "#6366f1" : "#e2e8f0",
                background: filtreStatus === s ? "#6366f1" : "#fff",
                color: filtreStatus === s ? "#fff" : "#475569",
                fontSize: "13px",
                cursor: "pointer",
                fontWeight: filtreStatus === s ? 600 : 400,
                transition: "all 0.15s",
              }}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filtrées.length === 0 && (
            <div style={{ textAlign: "center", color: "#94a3b8", padding: "48px 0", fontSize: "14px" }}>
              Aucune consultation trouvée.
            </div>
          )}
          {filtrées.map((c) => {
            const cfg = statusConfig[c.status];
            const actif = selected === c.id;
            return (
              <div
                key={c.id}
                onClick={() => setSelected(actif ? null : c.id)}
                style={{
                  background: "#fff",
                  borderRadius: "14px",
                  border: `1.5px solid ${actif ? "#6366f1" : "#e2e8f0"}`,
                  padding: "18px 20px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  transition: "border-color 0.15s, box-shadow 0.15s",
                  boxShadow: actif ? "0 0 0 3px #e0e7ff" : "none",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "16px", flex: 1 }}>
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "50%",
                      background: "#eef2ff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      fontWeight: 700,
                      color: "#6366f1",
                      flexShrink: 0,
                    }}
                  >
                    {c.patient.charAt(0)}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, color: "#0f172a", fontSize: "15px" }}>{c.patient}</p>
                    <p style={{ margin: "2px 0 0", color: "#64748b", fontSize: "13px" }}>{c.motif}</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "14px", flexShrink: 0 }}>
                  <span style={{ color: "#94a3b8", fontSize: "13px" }}>
                    {c.heure}
                  </span>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: "999px",
                      fontSize: "12px",
                      fontWeight: 600,
                      color: cfg.color,
                      background: cfg.bg,
                      border: `1px solid ${cfg.border}`,
                    }}
                  >
                    {cfg.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selected && consultation && (
        <div
          style={{
            width: "45%",
            background: "#fff",
            borderLeft: "1px solid #e2e8f0",
            padding: "32px 28px",
            overflowY: "auto",
            position: "sticky",
            top: 0,
            maxHeight: "100vh",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 600, color: "#0f172a" }}>{consultation.patient}</h2>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#94a3b8" }}>
                {consultation.date} à {consultation.heure}
              </p>
            </div>
            <button
              onClick={() => setSelected(null)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "20px",
                color: "#94a3b8",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>

          <Section titre="Motif" contenu={consultation.motif} />

          {consultation.symptomes && (
            <Section titre="Symptômes observés" contenu={consultation.symptomes} />
          )}

          {consultation.prescription && (
            <Section titre="Prescription" contenu={consultation.prescription} accent="#6366f1" />
          )}

          {consultation.recommandations && (
            <Section titre="Recommandations" contenu={consultation.recommandations} />
          )}

          {consultation.status === "en attente" && (
            <button
              style={{
                marginTop: "24px",
                width: "100%",
                padding: "13px",
                borderRadius: "12px",
                background: "#6366f1",
                color: "#fff",
                border: "none",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Démarrer la consultation
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function Section({ titre, contenu, accent }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <p
        style={{
          margin: "0 0 6px",
          fontSize: "11px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: accent || "#94a3b8",
        }}
      >
        {titre}
      </p>
      <p
        style={{
          margin: 0,
          fontSize: "14px",
          color: "#334155",
          lineHeight: 1.6,
          background: "#f8fafc",
          borderRadius: "10px",
          padding: "12px 14px",
        }}
      >
        {contenu}
      </p>
    </div>
  );
}
