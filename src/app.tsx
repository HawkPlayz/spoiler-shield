
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { detectSpoilers } from "./engine/spoilerDetector";

function App() {
  const [keywords, setKeywords] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("spoiler-keywords");
      return saved ? JSON.parse(saved) : [
        "Doctor Doom",
        "Avengers Doomsday",
        "Doomsday",
        "Trailer leaks",
        "Character reveals"
      ];
    } catch {
      return ["Doctor Doom", "Avengers Doomsday", "Doomsday"];
    }
  });

  const [newKeyword, setNewKeyword] = useState("");
  const [testText, setTestText] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "spoiler-keywords",
      JSON.stringify(keywords)
    );
  }, [keywords]);

  const addKeyword = (event: FormEvent) => {
    event.preventDefault();

    const keyword = newKeyword.trim();

    if (
      !keyword ||
      keywords.some(
        item => item.toLowerCase() === keyword.toLowerCase()
      )
    ) return;

    setKeywords([...keywords, keyword]);
    setNewKeyword("");
  };

  const removeKeyword = (index: number) => {
    setKeywords(keywords.filter((_, i) => i !== index));
  };

  const result = detectSpoilers(testText, keywords);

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
        <p>Take control of what you see online.</p>
      </section>

      <section className="protection card">
        <div>
          <p className="eyebrow">CURRENT PROFILE</p>
          <h3>Avengers: Doomsday</h3>
          <p>Your personal spoiler protection profile</p>
        </div>
        <span className="active">ACTIVE</span>
      </section>

      <section className="stats">
        <div className="card">
          <p>Blocked keywords</p>
          <h2>{keywords.length}</h2>
        </div>
        <div className="card">
          <p>Protection status</p>
          <h2>ON</h2>
        </div>
      </section>

      <section className="card keywords">
        <h3>Manage keywords</h3>

        <form onSubmit={addKeyword}>
          <input
            value={newKeyword}
            onChange={e => setNewKeyword(e.target.value)}
            placeholder="Enter a spoiler keyword..."
          />
          <button type="submit">Add keyword</button>
        </form>

        <div className="keyword-list">
          {keywords.map((keyword, index) => (
            <div className="keyword-item" key={index}>
              <span>{keyword}</span>
              <button
                type="button"
                onClick={() => removeKeyword(index)}
                aria-label={`Remove ${keyword}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Test spoiler detection</h3>
        <p className="muted">
          Enter some text to test your protection rules.
        </p>

        <textarea
          value={testText}
          onChange={e => setTestText(e.target.value)}
          placeholder="Paste text here to test..."
          rows={4}
        />

        {testText.trim() && (
          <div className="test-result">
            {result.blocked ? (
              <>
                <h3 className="blocked">Spoiler detected!</h3>
                <p>Matched: {result.matchedKeywords.join(", ")}</p>
              </>
            ) : (
              <h3 className="safe">No spoilers detected.</h3>
            )}
          </div>
        )}
      </section>

      <footer>
        SPOILER SHIELD · VERSION 0.2
      </footer>
    </main>
  );
}

export default App;

