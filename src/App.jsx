import Population4 from "./Population/Population4";

function App() {
  return (
    <>
      {/* HEADER */}
      <nav className="navbar navbar-dark bg-primary shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold fs-4">
            🇮🇳 India Population Dashboard
          </span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <Population4 />

      {/* FOOTER */}
      <footer className="bg-dark text-light text-center p-3 mt-5">
        © 2026 | Population Data Visualization | React Project
      </footer>
    </>
  );
}

export default App;
