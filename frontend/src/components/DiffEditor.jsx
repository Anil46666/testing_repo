import React from "react";
import { DiffEditor } from "@monaco-editor/react";

export default function DiffViewer({ left, right }) {

  if (!left && !right) {
    return <p className="empty">Upload files or paste text to compare</p>;
  }

  return (
    <div className="diff-container">

      <DiffEditor
        height="600px"
        language="javascript"
        original={left}
        modified={right}
        theme="vs-dark"
        options={{
          readOnly: true,
          renderSideBySide: true
        }}
      />

    </div>
  );
}