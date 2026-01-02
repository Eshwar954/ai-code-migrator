import { useState } from "react";
import Codeeditor from "../components/Codeeditor";
import MonacoDiff from "../components/MonacoDiff";
import { migrateCode } from "../services/api";
import { downloadFile } from "../utils/download";

export default function Home() {
  const [legacyCode, setLegacyCode] = useState(
    `var count=0; function increment(){ count++; console.log(count); }`
  );

  const [migratedCode, setMigratedCode] = useState("");
  const [Loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [target, setTarget] = useState("TypeScript");

  const handleExport = () => {
    const extension = target === "typescript" ? "ts" : "js";
    downloadFile(migratedCode, `migrated-code.${extension}`);
  };

  const handleMigrate = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await migrateCode({
        code: legacyCode,
        target,
      });

      console.log("Migrated code from backend:", data.migratedCode);

      setMigratedCode(data.migratedCode);
    } catch {
      setError("Migration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>AI-Assisted Code Migration</h1>

      <div style={{ marginBottom: "12px" }}>
        <label>Target:</label>
        <select value={target} onChange={(e) => setTarget(e.target.value)}>
          <option value="es6">ES6+</option>
          <option value="typescript">TypeScript</option>
        </select>
      </div>

      <h3>Legacy JavaScript</h3>
      <Codeeditor
        value={legacyCode}
        onChange={setLegacyCode}
        language="javascript"
      />

      <button className="btn" onClick={handleMigrate} disabled={Loading}>
        {Loading ? "Migrating..." : "Migrate"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {migratedCode && (
        <button
          className="btn"
          style={{ marginLeft: "10px", background: "#16a34a" }}
          onClick={handleExport}
        >
          Export
        </button>
      )}

      {migratedCode && (
        <div style={{ marginTop: "30px" }}>
          <h3>Migration Diff</h3>

          <div style={{ border: "1px solid #334155" }}>
            <MonacoDiff
              original={legacyCode}
              modified={migratedCode}
              language={target === "typescript" ? "typescript" : "javascript"}
            />
          </div>
        </div>
      )}
    </div>
  );
}
