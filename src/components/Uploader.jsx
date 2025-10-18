import React, { useState } from "react";

const ImageUploader = ({ onFileSelect }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [error, setError] = useState("");

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setSelectedFile(null);
      setPreviewUrl(null);
      setError("");
      if (onFileSelect) onFileSelect(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please upload a valid image file");
      setSelectedFile(null);
      setPreviewUrl(null);
      if (onFileSelect) onFileSelect(null);
      return;
    }

    setError("");
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    if (onFileSelect) onFileSelect(file);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-4">
      <div>
        <label
          htmlFor="file-uploader"
          className="block text-sm font-semibold text-slate-800 mb-1"
        >
          Upload Product Image
        </label>
        <p className="text-sm text-slate-500 mb-2">Upload a product image</p>

        <input
          id="file-uploader"
          type="file"
          accept="image/png,image/jpg,image/jpeg"
          onChange={handleFileSelect}
          className="block w-full text-sm text-slate-700
                 border border-slate-300 rounded-lg
                 file:mr-4 file:py-2 file:px-4
                 file:rounded-full file:border-0
                 file:text-sm file:font-semibold
                 file:bg-emerald-50 file:text-emerald-700
                 hover:file:bg-emerald-100
                 p-2 transition focus:outline-none focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      {error && <div className="text-red-600 text-sm">{error}</div>}
    </div>
  );
};

export default ImageUploader;
