export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          padding: "40px",
          borderRadius: "20px",
          background: "#111827",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            background: "linear-gradient(90deg, #22c55e, #3b82f6, #ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "20px",
          }}
        >
          Next.js Colors on GitHub
        </h1>

        <p
          style={{
            color: "#e5e7eb",
            fontSize: "1.2rem",
            marginBottom: "20px",
          }}
        >
          Push this project to GitHub and the code preview will look colorful.
        </p>

        <button
          style={{
            padding: "12px 24px",
            fontSize: "1rem",
            fontWeight: "bold",
            border: "none",
            borderRadius: "10px",
            background: "linear-gradient(90deg, #f59e0b, #ef4444)",
            color: "white",
            cursor: "pointer",
          }}
        >
          Launch Project
        </button>
      </div>
    </main>
  );
}