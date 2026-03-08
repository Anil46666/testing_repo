import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import FileUpload from "./components/FileUpload";
import DiffEditor from "./components/DiffEditor";

export default function App() {

  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [isComparing, setIsComparing] = useState(false);

  const handleCompare = async (file1, file2) => {
    const loadingToastId = "compare-loading";
    setIsComparing(true);
    toast.loading("Comparing files...", {
      toastId: loadingToastId,
      closeOnClick: false
    });

    try {
      const formData = new FormData();
      formData.append("file1", file1);
      formData.append("file2", file2);

      const res = await axios.post(
        "http://localhost:8000/compare",
        formData
      );

      setLeft(res.data.left);
      setRight(res.data.right);
      toast.update(loadingToastId, {
        render: "Comparison complete",
        type: "success",
        isLoading: false,
        autoClose: 2200,
        closeOnClick: true
      });
    } catch (error) {
      toast.update(loadingToastId, {
        render: "Comparison failed. Try again.",
        type: "error",
        isLoading: false,
        autoClose: 3200,
        closeOnClick: true
      });
    } finally {
      setIsComparing(false);
    }
  };

  return (
    <div className="container">
      <ToastContainer
        position="top-center"
        autoClose={1800}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable={false}
        theme="dark"
        hideProgressBar
        toastClassName="app-toast"
        bodyClassName="app-toast-body"
        progressClassName="app-toast-progress"
      />

      <h1>Meld Web Diff Tool</h1>

      <FileUpload onCompare={handleCompare} isComparing={isComparing} />

      <DiffEditor left={left} right={right} />

    </div>
  );
}