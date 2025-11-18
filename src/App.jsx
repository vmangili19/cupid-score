import { useState } from "react";

const QUESTIONS = [
  {
    key: "lifestyle",
    label: "Lifestyle pace",
    you: "You prefer…",
    partner: "Your ideal partner prefers…",
    options: [
      "Very chill / homebody",
      "Mostly relaxed",
      "Balanced / depends on mood",
      "Often active / social",
      "Always on the go / extrovert",
    ],
  },
  {
    key: "communication",
    label: "Communication style",
    you: "You are…",
    partner: "Your ideal partner is…",
    options: [
      "Very direct & blunt",
      "Mostly direct",
      "Balanced",
      "Soft-spoken",
      "Very emotionally expressive",
    ],
  },
  {
    key: "goals",
    label: "Relationship goals",
    you: "You want…",
    partner: "Your ideal partner wants…",
    options: [
      "Casual only",
      "Mostly casual",
      "Open to see where it goes",
      "Mostly serious",
      "Long-term / marriage focused",
    ],
  },
  {
    key: "values",
    label: "Core values alignment",
    you: "You care most about…",
    partner: "Your ideal partner cares most about…",
    options: [
      "Career / ambition",
      "Adventure / experiences",
      "Family / tradition",
      "Stability / security",
      "Growth / self-improvement",
    ],
  },
];

function calculateScore(answers) {
  if (!answers) return null;

  let totalDiff = 0;
  let maxDiff = 0;

  for (const q of QUESTIONS) {
    const youVal = answers[q.key]?.you;
    const partnerVal = answers[q.key]?.partner;
    if (youVal == null || partnerVal == null) continue;

    const diff = Math.abs(youVal - partnerVal);
    totalDiff += diff;
    maxDiff += 4; // max difference between 0 and 4
  }

  if (maxDiff === 0) return null;

  const mismatchRatio = totalDiff / maxDiff; // 0 to 1
  const score = Math.round(100 * (1 - mismatchRatio));

  return score;
}

function generateExplanation(score, answers) {
  if (score == null) return "";

  let tone;
  if (score >= 80) tone = "🔥 Very strong match on key preferences.";
  else if (score >= 60) tone = "✨ Good alignment with a few areas to discuss.";
  else if (score >= 40) tone = "🙂 Some overlap, but important differences to be aware of.";
  else tone = "⚠️ Big differences — might work only with strong communication and compromise.";

  const highlights = [];

  for (const q of QUESTIONS) {
    const youVal = answers[q.key]?.you;
    const partnerVal = answers[q.key]?.partner;
    if (youVal == null || partnerVal == null) continue;

    const diff = Math.abs(youVal - partnerVal);
    if (diff === 0) {
      highlights.push(`• You and your ideal partner are perfectly aligned on **${q.label.toLowerCase()}**.`);
    } else if (diff === 1) {
      highlights.push(`• You’re close on **${q.label.toLowerCase()}**, with slightly different tastes.`);
    } else if (diff >= 3) {
      highlights.push(
        `• There’s a big gap in **${q.label.toLowerCase()}** — this might need honest conversation.`
      );
    }
  }

  return `${tone}\n\n${highlights.join("\n") || ""}`;
}

function App() {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [explanation, setExplanation] = useState("");

  const handleChange = (qKey, who, valueIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [qKey]: {
        ...prev[qKey],
        [who]: valueIndex,
      },
    }));
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const s = calculateScore(answers);
    setScore(s);
    setExplanation(generateExplanation(s, answers));
  };

  return (
    <div className="app" style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>CupidScore 💘</h1>
        <p style={styles.subtitle}>
          A tiny compatibility playground inspired by <strong>Dataing</strong>.{" "}
          Adjust your traits vs. your ideal partner and see how your match score changes.
        </p>

        <form onSubmit={handleCalculate} style={styles.form}>
          {QUESTIONS.map((q) => (
            <div key={q.key} style={styles.questionBlock}>
              <h3 style={styles.questionTitle}>{q.label}</h3>
              <div style={styles.row}>
                <div style={styles.column}>
                  <label style={styles.label}>{q.you}</label>
                  <select
                    style={styles.select}
                    onChange={(e) => handleChange(q.key, "you", Number(e.target.value))}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select…
                    </option>
                    {q.options.map((opt, idx) => (
                      <option key={opt} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div style={styles.column}>
                  <label style={styles.label}>{q.partner}</label>
                  <select
                    style={styles.select}
                    onChange={(e) => handleChange(q.key, "partner", Number(e.target.value))}
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select…
                    </option>
                    {q.options.map((opt, idx) => (
                      <option key={opt} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}

          <button type="submit" style={styles.button}>
            Calculate Compatibility
          </button>
        </form>

        {score != null && (
          <div style={styles.resultBlock}>
            <h2 style={styles.score}>
              Compatibility Score: <span>{score}</span>/100
            </h2>
            <pre style={styles.explanation}>{explanation}</pre>
          </div>
        )}

        <p style={styles.footer}>
          Built by Varun Kumar Mangiligay · Demo concept for personalization & matching logic.
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "radial-gradient(circle at top, #ffe4ec 0, #f5f5ff 30%, #f0f4ff 60%, #e0ecff 100%)",
    padding: "24px",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },
  card: {
    maxWidth: "900px",
    width: "100%",
    background: "white",
    borderRadius: "24px",
    padding: "24px 28px",
    boxShadow: "0 18px 45px rgba(15, 23, 42, 0.14)",
    border: "1px solid rgba(148, 163, 184, 0.3)",
  },
  title: {
    fontSize: "28px",
    fontWeight: 700,
    marginBottom: "4px",
  },
  subtitle: {
    fontSize: "14px",
    color: "#4b5563",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  questionBlock: {
    padding: "12px 0",
    borderBottom: "1px solid #e5e7eb",
  },
  questionTitle: {
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "8px",
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },
  column: {
    flex: 1,
    minWidth: "220px",
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  label: {
    fontSize: "13px",
    color: "#6b7280",
  },
  select: {
    padding: "8px 10px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
  },
  button: {
    marginTop: "12px",
    padding: "10px 14px",
    borderRadius: "999px",
    border: "none",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    background:
      "linear-gradient(135deg, #ec4899, #f97316, #facc15)",
    color: "white",
    boxShadow: "0 10px 25px rgba(236, 72, 153, 0.35)",
  },
  resultBlock: {
    marginTop: "20px",
    paddingTop: "12px",
    borderTop: "1px dashed #e5e7eb",
  },
  score: {
    fontSize: "20px",
    fontWeight: 700,
    marginBottom: "8px",
  },
  explanation: {
    whiteSpace: "pre-wrap",
    fontSize: "13px",
    background: "#f9fafb",
    borderRadius: "12px",
    padding: "10px 12px",
    border: "1px solid #e5e7eb",
  },
  footer: {
    marginTop: "18px",
    fontSize: "12px",
    color: "#9ca3af",
    textAlign: "right",
  },
};

export default App;
