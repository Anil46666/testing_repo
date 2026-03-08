import React, { useState } from "react";

export default function FileUpload({ onCompare, isComparing }) {

  const [file1, setFile1] = useState(null);
  const [file2, setFile2] = useState(null);
  const [leftText, setLeftText] = useState("");
  const [rightText, setRightText] = useState("");

  const handleSubmit = async () => {
    if (!file1 || !file2) {
      alert("Upload both files");
      return;
    }

    await onCompare(file1, file2);
  };

  const handleTextCompare = async () => {
    if (!leftText.trim() || !rightText.trim()) {
      alert("Paste text in both boxes");
      return;
    }

    const leftFile = new File([leftText], "left.txt", { type: "text/plain" });
    const rightFile = new File([rightText], "right.txt", { type: "text/plain" });
    await onCompare(leftFile, rightFile);
  };

  return (
    <div className="upload-box">

      <p className="section-title">Compare using files</p>

      <input
        type="file"
        onChange={(e) => setFile1(e.target.files[0])}
      />

      <input
        type="file"
        onChange={(e) => setFile2(e.target.files[0])}
      />

      <button onClick={handleSubmit} disabled={isComparing}>
        {isComparing ? "Comparing..." : "Compare Files"}
      </button>

      <p className="section-title">Or paste text and compare</p>

      <div className="text-input-grid">
        <textarea
          value={leftText}
          onChange={(e) => setLeftText(e.target.value)}
          placeholder="Paste first text here"
          rows={8}
        />
        <textarea
          value={rightText}
          onChange={(e) => setRightText(e.target.value)}
          placeholder="Paste second text here"
          rows={8}
        />
      </div>

      <button onClick={handleTextCompare} disabled={isComparing}>
        {isComparing ? "Comparing..." : "Compare Pasted Text"}
      </button>

    </div>
  );
}