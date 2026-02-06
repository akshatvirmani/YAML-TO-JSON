"use client";
import React, { useCallback, useState } from "react";
import yaml from "js-yaml";

const YamlToJson: React.FC = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const handleChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      const { value } = event.currentTarget;
      setInput(value);

      try {
        const jsonObject = yaml.loadAll(value.trim());
        const formattedJson = JSON.stringify(jsonObject, null, 2);
        setOutput(formattedJson);
      } catch (error) {
        setOutput("Invalid YAML input");
      }
    },
    []
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#fafafa" }}>
      <header style={{ textAlign: "center", padding: "18px", backgroundColor: "#333", color: "white" }}>
        <h1 style={{ margin: "1", fontSize: "2.5em", fontWeight: "bold" }}>YAML To JSON</h1>
        <p style={{ margin: "6px 0 0 0", fontSize: "1em" }}>Paste your YAML on the left and get valid, formatted JSON instantly on the right.</p>
      </header>
      <main style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "flex-start", gap: "16px", padding: "20px", color: "#636363" }}>
        <div style={{ display: "flex", gap: "16px", width: "100%", maxWidth: "1200px" }}>
          <textarea
            placeholder="Enter YAML here"
            value={input}
            onChange={handleChange}
            style={{
              flex: 1,
              height: "400px",
              fontFamily: "monospace",
              padding: "12px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              fontSize: "14px",
            }}
          />

          <textarea
            placeholder="Your converted JSON will appear here…"
            value={output}
            readOnly
            style={{
              flex: 1,
              height: "400px",
              fontFamily: "monospace",
              padding: "12px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              fontSize: "14px",
            }}
          />
        </div>
      </main>
      <footer style={{ textAlign: "center", padding: "15px", backgroundColor: "#eee", color: "#666", fontSize: "0.9em" }}>
        <p> No uploads. No signup. Just paste and convert. <br></br> <a href="https://kusho.ai"> Made by <span style={{ color: "#0066cc" }}>KushoAI</span></a></p>
      </footer>
    </div>
  );
};

export default YamlToJson;
