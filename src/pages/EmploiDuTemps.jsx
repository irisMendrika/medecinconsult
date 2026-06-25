import { useState } from "react";

const HEURES = ["08:00","08:30","09:00","09:30","10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00"];

const JOURS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

function getLundiDeLaSemaine(date) {
  const d = new Date(date);
  const jour = d.getDay();
  const diff = jour === 0 ? -6 : 1 - jour;
  d.setDate(d.getDate() + diff);
  return d;
}

function formatDate(date) {
  return date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
}

function isSameDay(d1, d2) {
  return d1.toDateString() === d2.toDateString();
}

const rdvInitiaux = [
  { id: 1, patient: "Rakoto Jean", motif: "Suivi tension", date: new Date(2026, 5, 22), heureDebut: "08:30", heureFin: "09:00", couleur: "#6366f1" },
  { id: 2, patient: "Rasoa Marie", motif: "Consultation générale", date: new Date(2026, 5, 23), heureDebut: "10:00", heureFin: "10:30", couleur: "#0ea5e9" },
  { id: 3, patient: "Andry Paul", motif: "Fièvre et toux", date: new Date(2026, 5, 24), heureDebut: "14:00", heureFin: "14:30", couleur: "#f59e0b" },
  { id: 4, patient: "Volatiana Clara", motif: "Post-opératoire", date: new Date(2026, 5, 25), heureDebut: "09:00", heureFin: "09:30", couleur: "#10b981" },
];

export default function EmploiDuTemps() {
  const [semaine, setSemaine] = useState(getLundiDeLaSemaine(new Date()));
  const [rdvs, setRdvs] = useState(rdvInitiaux);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ patient: "", motif: "", heureDebut: "08:00", heureFin: "08:30" });
  const [jourSelectionne, setJourSelectionne] = useState(null);

  const joursAvecDates = JOURS.map((nom, i) => {
    const d = new Date(semaine);
    d.setDate(semaine.getDate() + i);
    return { nom, date: d };
  });

  const semaineLabel = `${formatDate(joursAvecDates[0].date)} — ${formatDate(joursAvecDates[5].date)}`;

  function semainePrecedente() {
    const d = new Date(semaine);
    d.setDate(d.getDate() - 7);
    setSemaine(d);
  }

  function semaineSuivante() {
    const d = new Date(semaine);
    d.setDate(d.getDate() + 7);
    setSemaine(d);
  }

  function getRdvDuCreneau(date, heure) {
    return rdvs.find((r) => isSameDay(r.date, date) && r.heureDebut === heure);
  }

  function ouvrirModal(date) {
    setJourSelectionne(date);
    setForm({ patient: "", motif: "", heureDebut: "08:00", heureFin: "08:30" });
    setModal("ajout");
  }

  function ajouterRdv() {
    if (!form.patient || !form.motif) return;
    const couleurs = ["#6366f1", "#0ea5e9", "#f59e0b", "#10b981", "#ec4899", "#f97316"];
    const newRdv = {
      id: Date.now(),
      patient: form.patient,
      motif: form.motif,
      date: jourSelectionne,
      heureDebut: form.heureDebut,
      heureFin: form.heureFin,
      couleur: couleurs[Math.floor(Math.random() * couleurs.length)],
    };
    setRdvs([...rdvs, newRdv]);
    setModal(null);
  }

  function supprimerRdv(id) {
    setRdvs(rdvs.filter((r) => r.id !== id));
    setModal(null);
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", fontFamily: "'Segoe UI', sans-serif", padding: "28px" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "22px", fontWeight: 600, color: "#0f172a" }}>Emploi du temps</h1>
            <p style={{ margin: "4px 0 0", color: "#64748b", fontSize: "14px" }}>{semaineLabel}</p>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={semainePrecedente} style={btnNav}>‹</button>
            <button onClick={() => setSemaine(getLundiDeLaSemaine(new Date()))} style={{ ...btnNav, fontSize: "13px", padding: "8px 14px" }}>
              Aujourd'hui
            </button>
            <button onClick={semaineSuivante} style={btnNav}>›</button>
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: "16px", border: "1px solid #e2e8f0", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "64px repeat(6, 1fr)", borderBottom: "1px solid #e2e8f0" }}>
            <div style={{ padding: "12px", background: "#f8fafc" }} />
            {joursAvecDates.map(({ nom, date }) => {
              const estAujourdhui = isSameDay(date, new Date());
              return (
                <div
                  key={nom}
                  style={{
                    padding: "12px 8px",
                    textAlign: "center",
                    borderLeft: "1px solid #e2e8f0",
                    background: estAujourdhui ? "#eef2ff" : "#f8fafc",
                  }}
                >
                  <p style={{ margin: 0, fontSize: "12px", color: "#94a3b8", fontWeight: 500 }}>{nom}</p>
                  <p style={{
                    margin: "2px 0 0",
                    fontSize: "16px",
                    fontWeight: 700,
                    color: estAujourdhui ? "#6366f1" : "#0f172a",
                  }}>
                    {date.getDate()}
                  </p>
                </div>
              );
            })}
          </div>

          <div style={{ overflowY: "auto", maxHeight: "600px" }}>
            {HEURES.map((heure) => (
              <div
                key={heure}
                style={{ display: "grid", gridTemplateColumns: "64px repeat(6, 1fr)", borderBottom: "1px solid #f1f5f9", minHeight: "52px" }}
              >
                <div style={{ padding: "6px 8px", color: "#94a3b8", fontSize: "12px", textAlign: "right", paddingRight: "12px", paddingTop: "8px" }}>
                  {heure}
                </div>
                {joursAvecDates.map(({ date }) => {
                  const rdv = getRdvDuCreneau(date, heure);
                  return (
                    <div
                      key={date.toISOString()}
                      onClick={() => !rdv && ouvrirModal(date)}
                      style={{
                        borderLeft: "1px solid #f1f5f9",
                        padding: "4px",
                        cursor: rdv ? "default" : "pointer",
                        position: "relative",
                      }}
                    >
                      {rdv && (
                        <div
                          onClick={() => setModal({ type: "detail", rdv })}
                          style={{
                            background: rdv.couleur + "18",
                            borderLeft: `3px solid ${rdv.couleur}`,
                            borderRadius: "6px",
                            padding: "5px 8px",
                            cursor: "pointer",
                            height: "100%",
                          }}
                        >
                          <p style={{ margin: 0, fontSize: "12px", fontWeight: 600, color: rdv.couleur }}>{rdv.patient}</p>
                          <p style={{ margin: 0, fontSize: "11px", color: "#64748b" }}>{rdv.motif}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#cbd5e1", fontSize: "13px", marginTop: "16px" }}>
          Cliquez sur un créneau vide pour ajouter un rendez-vous
        </p>
      </div>

      {modal === "ajout" && (
        <div style={overlay} onClick={() => setModal(null)}>
          <div style={modalBox} onClick={(e) => e.stopPropagation()}>
            <h3 style={{ margin: "0 0 20px", fontSize: "17px", color: "#0f172a" }}>
              Nouveau RDV — {jourSelectionne?.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
            </h3>
            <input placeholder="Nom du patient" value={form.patient} onChange={(e) => setForm({ ...form, patient: e.target.value })} style={input} />
            <input placeholder="Motif" value={form.motif} onChange={(e) => setForm({ ...form, motif: e.target.value })} style={input} />
            <div style={{ display: "flex", gap: "12px" }}>
              <div style={{ flex: 1 }}>
                <label style={label}>Début</label>
                <select value={form.heureDebut} onChange={(e) => setForm({ ...form, heureDebut: e.target.value })} style={input}>
                  {HEURES.map((h) => <option key={h}>{h}</option>)}
                </select>
              </div>
              <div style={{ flex: 1 }}>
                <label style={label}>Fin</label>
                <select value={form.heureFin} onChange={(e) => setForm({ ...form, heureFin: e.target.value })} style={input}>
                  {HEURES.map((h) => <option key={h}>{h}</option>)}
                </select>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button onClick={() => setModal(null)} style={btnSecondaire}>Annuler</button>
              <button onClick={ajouterRdv} style={btnPrimaire}>Ajouter</button>
            </div>
          </div>
        </div>
      )}

      {modal?.type === "detail" && (
        <div style={overlay} onClick={() => setModal(null)}>
          <div style={modalBox} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <h3 style={{ margin: 0, fontSize: "17px", color: "#0f172a" }}>{modal.rdv.patient}</h3>
              <button onClick={() => setModal(null)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: "#94a3b8" }}>×</button>
            </div>
            <InfoLigne label="Motif" valeur={modal.rdv.motif} />
            <InfoLigne label="Date" valeur={modal.rdv.date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })} />
            <InfoLigne label="Horaire" valeur={`${modal.rdv.heureDebut} → ${modal.rdv.heureFin}`} />
            <button
              onClick={() => supprimerRdv(modal.rdv.id)}
              style={{ ...btnSecondaire, marginTop: "20px", color: "#ef4444", borderColor: "#fecaca", width: "100%" }}
            >
              Supprimer ce rendez-vous
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function InfoLigne({ label, valeur }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <p style={{ margin: "0 0 4px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: "#94a3b8" }}>{label}</p>
      <p style={{ margin: 0, fontSize: "14px", color: "#334155", background: "#f8fafc", padding: "10px 12px", borderRadius: "8px" }}>{valeur}</p>
    </div>
  );
}

const btnNav = {
  padding: "8px 12px",
  borderRadius: "8px",
  border: "1px solid #e2e8f0",
  background: "#fff",
  cursor: "pointer",
  fontSize: "16px",
  color: "#475569",
};

const overlay = {
  position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)",
  display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100,
};

const modalBox = {
  background: "#fff", borderRadius: "16px", padding: "28px",
  width: "100%", maxWidth: "420px", boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
};

const input = {
  width: "100%", padding: "10px 14px", borderRadius: "10px",
  border: "1px solid #e2e8f0", fontSize: "14px", marginBottom: "12px",
  outline: "none", boxSizing: "border-box", color: "#0f172a", background: "#fff",
};

const label = { display: "block", fontSize: "12px", color: "#64748b", marginBottom: "4px" };

const btnPrimaire = {
  flex: 1, padding: "11px", borderRadius: "10px", border: "none",
  background: "#6366f1", color: "#fff", fontWeight: 600, fontSize: "14px", cursor: "pointer",
};

const btnSecondaire = {
  flex: 1, padding: "11px", borderRadius: "10px",
  border: "1px solid #e2e8f0", background: "#fff", color: "#475569", fontSize: "14px", cursor: "pointer",
};
