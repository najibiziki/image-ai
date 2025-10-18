import React, { useState } from "react";
import { lifestyleShotByText, lifestyleShotByImage } from "../api/lifestyleAPI";
import { fileToBase64 } from "../utils/fileToBase64";
import ImageUploader from "../components/Uploader";
import ResultCard from "../components/ResultCard";

const apiKey = import.meta.env.VITE_BRIA_API_KEY;

function LifestyleShot() {
  const [productFile, setProductFile] = useState(null);
  const [refFile, setRefFile] = useState(null);
  const [scenePrompt, setScenePrompt] = useState("");
  const [shotType, setShotType] = useState("Text Prompt");
  const [placementType, setPlacementType] = useState("Original");
  const [numResults, setNumResults] = useState(1);
  const [shotWidth, setShotWidth] = useState(1000);
  const [shotHeight, setShotHeight] = useState(1000);
  const [positions, setPositions] = useState([]);
  const [padLeft, setPadLeft] = useState(0);
  const [padRight, setPadRight] = useState(0);
  const [padTop, setPadTop] = useState(0);
  const [padBottom, setPadBottom] = useState(0);
  const [fgWidth, setFgWidth] = useState(500);
  const [fgHeight, setFgHeight] = useState(500);
  const [fgX, setFgX] = useState(100);
  const [fgY, setFgY] = useState(100);
  const [syncMode, setSyncMode] = useState(true);
  const [originalQuality, setOriginalQuality] = useState(false);
  const [forceRmbg, setForceRmbg] = useState(false);
  const [contentMod, setContentMod] = useState(true);
  const [fastMode, setFastMode] = useState(false);
  const [optimizeDesc, setOptimizeDesc] = useState(true);
  const [excludeElements, setExcludeElements] = useState("");
  const [enhanceRef, setEnhanceRef] = useState(false);
  const [refInfluence, setRefInfluence] = useState(0.5);
  const [sku, setSku] = useState("");

  const [editedImage, setEditedImage] = useState(null);
  const [pendingUrls, setPendingUrls] = useState([]);
  const [statusMsg, setStatusMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLifestyleShot = async () => {
    if (
      !productFile ||
      !apiKey ||
      (shotType === "Text Prompt" && !scenePrompt) ||
      (shotType === "Reference Image" && !refFile)
    ) {
      setStatusMsg("Missing required input.");
      return;
    }

    try {
      setLoading(true);
      setPendingUrls(["pending"]);
      const base64 = await fileToBase64(productFile);

      const commonParams = {
        placement_type: placementType.toLowerCase().replace(" ", "_"),
        num_results: numResults,
        sync: syncMode,
        original_quality: originalQuality,
        force_rmbg: forceRmbg,
        content_moderation: contentMod,
        sku: sku || null,
        shot_size:
          placementType !== "Original" ? [shotWidth, shotHeight] : [1000, 1000],
      };

      if (placementType === "Manual Placement") {
        commonParams.manual_placement_selection = positions.map((p) =>
          p.toLowerCase().replace(" ", "_")
        );
      }

      if (placementType === "Manual Padding") {
        commonParams.padding_values = [padLeft, padRight, padTop, padBottom];
      }

      if (placementType === "Custom Coordinates") {
        commonParams.foreground_image_size = [fgWidth, fgHeight];
        commonParams.foreground_image_location = [fgX, fgY];
      }

      let result;

      if (shotType === "Text Prompt") {
        result = await lifestyleShotByText({
          apiKey,
          base64,
          scenePrompt,
          fastMode,
          optimizeDesc,
          excludeElements: !fastMode ? excludeElements : null,
          ...commonParams,
        });
      } else {
        const refBase64 = await fileToBase64(refFile);
        result = await lifestyleShotByImage({
          apiKey,
          base64,
          refBase64,
          ...commonParams,
          enhance_ref_image: enhanceRef,
          ref_image_influence: refInfluence,
        });
      }

      if (syncMode) {
        const url = result.result?.[0]?.[0] || null;

        if (url) {
          setEditedImage(url);
          setPendingUrls([]);
        } else {
          setStatusMsg("❌ No image URL found in response");
        }
      } else {
        setPendingUrls(result.urls || []);
      }
    } catch (error) {
      console.error(error);
      setStatusMsg(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-slate-700">
      <h2 className="text-3xl font-bold text-emerald-700 text-center mb-8 flex items-center justify-center gap-3">
        🛍️ Lifestyle Shot Generator
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Controls Section */}
        <div className="md:w-1/2 space-y-6">
          {/* Upload Product Image */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-xl font-semibold text-slate-800">
              1. Upload Product Image
            </h3>
            <ImageUploader onFileSelect={setProductFile} />
          </div>

          {/* Choose Shot Type */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-xl font-semibold text-slate-800">
              2. Choose Shot Type
            </h3>

            <div className="flex gap-4">
              {["Text Prompt", "Reference Image"].map((type) => (
                <button
                  key={type}
                  onClick={() => setShotType(type)}
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition
          ${
            shotType === type
              ? "bg-emerald-600 text-white shadow-md"
              : "bg-gray-100 text-slate-700 hover:bg-gray-200"
          }`}
                  type="button"
                >
                  {type}
                </button>
              ))}
            </div>

            {shotType === "Text Prompt" && (
              <input
                type="text"
                value={scenePrompt}
                onChange={(e) => setScenePrompt(e.target.value)}
                placeholder="Describe the scene (e.g. kitchen counter, beach, etc.)"
                className="w-full mt-4 p-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all"
              />
            )}

            {shotType === "Reference Image" && (
              <div className="mt-4">
                <ImageUploader onFileSelect={setRefFile} />
              </div>
            )}
          </div>

          {/* Generate Button */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-xl font-semibold text-slate-800">
              3. Generate
            </h3>

            <button
              onClick={handleLifestyleShot}
              disabled={loading}
              className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-md flex items-center justify-center gap-2 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              🚀 Generate Lifestyle Shot
            </button>

            {statusMsg && (
              <p className="text-sm text-emerald-700 text-center font-medium">
                {statusMsg}
              </p>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="md:w-1/2 space-y-6 ">
          <ResultCard editedImage={editedImage} pendingUrls={pendingUrls} />
        </div>
      </div>
    </div>
  );
}

export default LifestyleShot;
