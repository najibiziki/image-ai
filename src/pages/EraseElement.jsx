import React, { useState } from "react";
import { downloadImageBlob } from "../utils/download";
import { fileToBase64 } from "../utils/fileToBase64";
import { eraseForeground } from "../api/eraseForeground";
import ImageUploader from "../components/Uploader";
import DrawingCanvas from "../components/DrawingCanvas";
import ResultCard from "../components/ResultCard";

const apiKey = import.meta.env.VITE_BRIA_API_KEY;

function EraseElements() {
  const [eraseFile, setEraseFile] = useState(null);
  const [erasePreview, setErasePreview] = useState(null);
  const [eraseCanvasSize, setEraseCanvasSize] = useState({
    width: 0,
    height: 0,
  });
  const [eraseMask, setEraseMask] = useState(null);
  const [eraseContentMod, setEraseContentMod] = useState(false);
  const [editedImage, setEditedImage] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [isErasing, setIsErasing] = useState(false);
  const [pendingUrls, setPendingUrls] = useState([]);

  // Handle image upload and set canvas dimensions
  const handleFileUpload = (file, setFile, setPreview, setCanvasSize) => {
    setFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target.result;
      setPreview(result);

      const img = new Image();
      img.onload = () => {
        const scaleFactor = 0.3;
        setCanvasSize({
          width: Math.floor(img.width * scaleFactor),
          height: Math.floor(img.height * scaleFactor),
        });
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  // Trigger the erase operation via API
  const handleErase = async () => {
    if (!eraseFile || !apiKey) {
      setStatusMsg("⚠️ Please upload an image and ensure the API key is set.");
      return;
    }

    setIsErasing(true);
    setStatusMsg("");
    setPendingUrls(["pending"]);

    try {
      const base64 = await fileToBase64(eraseFile);
      const result = await eraseForeground(
        apiKey,
        base64,
        eraseMask,
        eraseContentMod
      );
      setEditedImage(result.result_url);
    } catch (error) {
      setStatusMsg(`❌ Error: ${error.message}`);
    } finally {
      setIsErasing(false);
      setPendingUrls([]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-slate-700">
      <h2 className="text-3xl font-bold text-emerald-700 text-center mb-8 flex items-center justify-center gap-3">
        ✂️ Erase Elements
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/2 space-y-6">
          {/* Upload Image */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-xl font-semibold text-slate-800">
              1. Upload Image
            </h3>
            <ImageUploader
              onFileSelect={(file) =>
                handleFileUpload(
                  file,
                  setEraseFile,
                  setErasePreview,
                  setEraseCanvasSize
                )
              }
            />
          </div>

          {/* Draw Mask */}
          {erasePreview && (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
              <h3 className="text-xl font-semibold text-slate-800">
                2. Draw Mask
              </h3>
              <div className="overflow-auto border border-slate-200 rounded-lg flex justify-center p-2 bg-gray-50">
                <DrawingCanvas
                  width={eraseCanvasSize.width}
                  height={eraseCanvasSize.height}
                  imageSrc={erasePreview}
                  onDrawComplete={(dataUrl) =>
                    setEraseMask(dataUrl.split(",")[1])
                  }
                />
              </div>
            </div>
          )}

          {/* Settings & Erase */}
          {erasePreview && (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
              <h3 className="text-xl font-semibold text-slate-800">
                3. Settings & Erase
              </h3>

              <label className="flex items-center gap-2 bg-gray-100 border border-slate-300 rounded-md px-3 py-2">
                <input
                  type="checkbox"
                  checked={eraseContentMod}
                  onChange={(e) => setEraseContentMod(e.target.checked)}
                  className="accent-emerald-600"
                />
                <span className="text-slate-700">Content Mod</span>
              </label>

              <button
                onClick={handleErase}
                disabled={isErasing}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isErasing ? "Erasing..." : "✨ Erase Area"}
              </button>

              {statusMsg && (
                <p className="text-sm text-emerald-700 text-center font-medium">
                  {statusMsg}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Result Preview */}
        <div className="md:w-1/2 space-y-6">
          <ResultCard editedImage={editedImage} pendingUrls={pendingUrls} />
        </div>
      </div>
    </div>
  );
}

export default EraseElements;
