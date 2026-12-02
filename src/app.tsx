
import React from "react";

function App() {
  return (
    <main className="app">
      <header className="header">
        <div className="brand">
          <span className="shield">🛡️</span>
          <h1>Spoiler Shield</h1>
        </div>
        <span className="status">PROTECTION ACTIVE</span>
      </header>

      <section className="welcome">
        <p className="eyebrow">YOUR PERSONAL SPOILER DEFENCE</p>
        <h2>Enjoy the internet.<br />
          Leave the spoilers behind.</h2>
        <p>Protect your viewing experience with
          intelligent keyword filtering.</p>
      </section>

      <section className="protection card">
        <div>
          <p className="eyebrow">CURRENT PROFILE</p>
          <h3>Avengers: Doomsday</h3>
          <p>Your spoiler protection profile</p>
        </div>
        <span className="active">ACTIVE</span>
      </section>

      <section className="stats">
        <div className="card">
          <p>Blocked keywords</p>
          <h2>12</h2>
        </div>
        <div className="card">
          <p>Protection status</p>
          <h2>ON</h2>
        </div>
      </section>

      <section className="card keywords">
        <h3>Protected keywords</h3>
        <div className="tags">
          <span>Doctor Doom</span>
          <span>Avengers</span>
          <span>Doomsday</span>
          <span>Trailer leaks</span>
          <span>Character reveals</span>
        </div>
        <p className="muted">
          Keyword management coming next.
        </p>
      </section>

      <footer>
        SPOILER SHIELD · VERSION 0.1
      </footer>
    </main>
  );
}

export default App;
