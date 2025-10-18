import React, { useState } from "react";
import ImageUploader from "../components/Uploader";
import DrawingCanvas from "../components/DrawingCanvas";
import { fileToBase64 } from "../utils/fileToBase64";
import { generativeFill } from "../api/generativeFillAPI";
import ResultCard from "../components/ResultCard";

const apiKey = import.meta.env.VITE_BRIA_API_KEY;

const GenerativeFill = () => {
  const [fillFile, setFillFile] = useState(null);
  const [fillPreview, setFillPreview] = useState(null);
  const [fillCanvasSize, setFillCanvasSize] = useState({
    width: 100,
    height: 100,
  });
  const [fillMask, setFillMask] = useState(null);
  const [fillPrompt, setFillPrompt] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [fillSeed, setFillSeed] = useState(0);
  const [fillContentMod, setFillContentMod] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [editedImage, setEditedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pendingUrls, setPendingUrls] = useState([]);

  // Handle uploaded image: set preview and resize canvas
  const handleFileUpload = async (file, setFile, setPreview, setCanvasSize) => {
    if (!file) return;

    setFile(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result);
    reader.readAsDataURL(file);

    const img = new Image();
    img.onload = () => {
      const scaleFactor = 0.3;
      const newWidth = Math.floor(img.width * scaleFactor);
      const newHeight = Math.floor(img.height * scaleFactor);
      setCanvasSize({ width: newWidth, height: newHeight });
    };
    img.src = URL.createObjectURL(file);
  };

  // Main handler to call the generative fill API
  const handleGenerativeFill = async () => {
    if (!fillFile || !fillPrompt || !apiKey) {
      setStatusMsg("⚠️ Please upload an image and enter a prompt.");
      return;
    }

    let currentMask = fillMask;

    if (!currentMask) {
      const canvas = document.querySelector("canvas");
      if (canvas) {
        const dataUrl = canvas.toDataURL("image/png");
        currentMask = dataUrl.split(",")[1];
        setFillMask(currentMask);
      }
    }

    if (!currentMask) {
      setStatusMsg("⚠️ Please draw a mask on the image.");
      return;
    }

    try {
      setPendingUrls(["Pending"]);
      setIsGenerating(true);

      const imageBase64 = await fileToBase64(fillFile);
      const result = await generativeFill(
        apiKey,
        imageBase64,
        currentMask,
        fillPrompt,
        negativePrompt || null,
        1,
        true,
        fillSeed || null,
        fillContentMod,
        "manual"
      );

      const url = result.urls?.[0] || result.result_url;
      setEditedImage(url);
    } catch (error) {
      setStatusMsg(`❌ Error: ${error.message}`);
    } finally {
      setIsGenerating(false);
      setPendingUrls([]);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-slate-700">
      <h2 className="text-3xl font-bold text-emerald-700 text-center mb-8 flex items-center justify-center gap-3">
        🎨 Generative Fill
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* LEFT SIDE: Input + Controls */}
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
                  setFillFile,
                  setFillPreview,
                  setFillCanvasSize
                )
              }
            />
          </div>

          {/* Draw Mask on Image */}
          {fillPreview && (
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
              <h3 className="text-xl font-semibold text-slate-800">
                2. Draw on Image
              </h3>
              <div className="overflow-auto border border-slate-200 rounded-lg flex justify-center p-2 bg-gray-50">
                <DrawingCanvas
                  width={fillCanvasSize.width}
                  height={fillCanvasSize.height}
                  imageSrc={fillPreview}
                  onDrawComplete={(dataUrl) =>
                    setFillMask(dataUrl.split(",")[1])
                  }
                />
              </div>
            </div>
          )}

          {/* Prompt & Settings */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-xl font-semibold text-slate-800">
              3. Prompt & Settings
            </h3>

            <textarea
              className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
              rows={3}
              value={fillPrompt}
              onChange={(e) => setFillPrompt(e.target.value)}
              placeholder="📝 Describe what to generate"
            />

            <textarea
              className="w-full p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-300"
              rows={2}
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              placeholder="🙅 Negative prompt (optional)"
            />

            <div className="flex flex-col lg:flex-row lg:flex-wrap gap-4">
              {/* Seed input */}
              <div className="flex items-center gap-2 bg-gray-100 border border-slate-300 rounded-md px-3 py-2 w-full lg:w-auto">
                <span className="text-slate-700">Seed:</span>
                <input
                  type="number"
                  min={0}
                  value={fillSeed}
                  className="w-24 border border-slate-300 p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-400"
                  onChange={(e) => setFillSeed(Number(e.target.value))}
                />
              </div>

              {/* Content moderation toggle */}
              <label className="flex items-center gap-2 bg-gray-100 border border-slate-300 rounded-md px-3 py-2 w-full lg:w-auto">
                <input
                  type="checkbox"
                  checked={fillContentMod}
                  onChange={(e) => setFillContentMod(e.target.checked)}
                  className="accent-emerald-600"
                />
                <span className="text-slate-700">Content Mod</span>
              </label>
            </div>
          </div>

          {/* Generate Button */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-xl font-semibold text-slate-800">
              4. Generate
            </h3>

            <button
              onClick={handleGenerativeFill}
              disabled={isGenerating}
              className="w-full px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-semibold shadow-md flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isGenerating ? "Generating..." : "✨ Generate"}
            </button>

            {statusMsg && (
              <p className="text-sm text-emerald-700 text-center font-medium">
                {statusMsg}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Result */}
        <div className="md:w-1/2 space-y-6">
          <ResultCard editedImage={editedImage} pendingUrls={pendingUrls} />
        </div>
      </div>
    </div>
  );
};

export default GenerativeFill;
