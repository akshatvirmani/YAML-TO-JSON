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
    <div style={{ display: "flex", gap: "16px", padding: "16px" }}>
      <textarea
        placeholder="Enter YAML here"
        value={input}
        onChange={handleChange}
        style={{
          width: "50%",
          height: "300px",
          fontFamily: "monospace",
          padding: "8px",
        }}
      />

      <textarea
        placeholder="JSON output"
        value={output}
        readOnly
        style={{
          width: "50%",
          height: "300px",
          fontFamily: "monospace",
          padding: "8px",
         
        }}
      />
    </div>
  );
};

export default YamlToJson;
