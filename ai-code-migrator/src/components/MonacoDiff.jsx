import { DiffEditor } from "@monaco-editor/react";

export default function MonacoDiff({ original, modified, language }) {
  if (!modified) return null;
  return (
    <DiffEditor
      height="45vh"
      original={original}
      modified={modified}
      language={language}
      theme="vs-dark"
      options={{
        readOnly: true,
        renderSideBySide: true,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
      }}
    />
  );
}
