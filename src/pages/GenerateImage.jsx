import React, { useState } from "react";
import { downloadImageBlob } from "../utils/download";
import { generateHdImage } from "../api/imageAPI";
import { useLocalStorage } from "../hooks/useLocalImages";
const apiKey = import.meta.env.VITE_BRIA_API_KEY;
import { Link } from "react-router-dom";

function GenerateImage() {
  const [prompt, setPrompt] = useLocalStorage("prompt");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [numImages, setNumImages] = useState(1);
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [enhanceImg, setEnhanceImg] = useState(false);
  const [style, setStyle] = useState("Realistic");
  const [loading, setLoading] = useState(false);
  const [editedImages, setEditedImages] = useLocalStorage("editedImages");
  const handleEnhancePrompt = () => {
    if (!prompt) return;
    setEnhancedPrompt(`A high-quality photo of ${prompt}`);
  };

  const handleGenerateImages = async () => {
    if (!apiKey || !prompt) {
      setStatusMsg("❌ Missing prompt or API key");
      return;
    }

    setLoading(true);
    setStatusMsg("Generating...");
    let finalPrompt = enhancedPrompt || prompt;
    if (style !== "Realistic") {
      finalPrompt += `, in ${style.toLowerCase()} style`;
    }

    try {
      const result = await generateHdImage(
        finalPrompt,
        apiKey,
        "2.2",
        numImages,
        aspectRatio,
        true,
        null,
        "",
        null,
        null,
        style === "Realistic" ? "photography" : "art",
        false,
        enhanceImg,
        true,
        false
      );

      let urls = [];

      if (Array.isArray(result.result_urls)) {
        urls = result.result_urls;
      } else if (Array.isArray(result.result)) {
        urls = result.result.map((item) => item?.urls?.[0]).filter(Boolean);
      } else if (result.result_url) {
        urls = [result.result_url];
      }

      if (urls.length > 0) {
        setEditedImages(urls);
        setStatusMsg(`✨ Generated ${urls.length} image(s) successfully!`);
      } else {
        setStatusMsg("No valid result");
      }
    } catch (error) {
      setStatusMsg(`❌ Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 text-slate-700">
      <h1 className="text-3xl font-bold text-emerald-700 mb-8 flex items-center gap-3">
        🎨 Generate Image
      </h1>

      <div className="flex flex-col md:flex-row gap-8 justify-center  min-h-screen py-8">
        <div className="md:flex-1 w-full ">
          {/* LEFT: Prompt Section */}

          <div className="w-full ">
            <div className="p-6 rounded-lg shadow-sm border border-slate-200">
              <label className="block text-sm font-semibold text-slate-800 mb-3">
                Image Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your image in detail (e.g., 'A majestic dragon flying over mountains at sunset...')"
                rows={5}
                className="w-full p-4 border border-slate-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent transition-all"
              />
              {enhancedPrompt && (
                <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
                  <p className="text-sm text-emerald-800">
                    <strong>✨ Enhanced:</strong> {enhancedPrompt}
                  </p>
                </div>
              )}
              <div className="flex flex-wrap gap-3 justify-center mt-4">
                <button
                  onClick={handleEnhancePrompt}
                  disabled={loading}
                  className="w-full px-6 py-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  ✨ Enhance Prompt
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Settings Panel */}
          <div className="w-full mt-2 ">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
              <h3 className="text-xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                ⚙️ Generation Settings
              </h3>

              <div className="space-y-2 mb-6">
                <label className="block text-sm font-semibold text-slate-700">
                  Images to Generate:{" "}
                  <span className="text-emerald-600">{numImages}</span>
                </label>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={numImages}
                  onChange={(e) => setNumImages(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-xs text-slate-500">
                  <span>1</span>
                  <span>4</span>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Aspect Ratio
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {["1:1", "16:9", "9:16", "4:3", "3:4"].map((ratio) => (
                    <button
                      key={ratio}
                      onClick={() => setAspectRatio(ratio)}
                      className={`px-3 py-2 text-xs rounded-lg transition-all ${
                        aspectRatio === ratio
                          ? "bg-emerald-600 text-white shadow-md"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {ratio}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg mb-6">
                <input
                  type="checkbox"
                  checked={enhanceImg}
                  onChange={(e) => setEnhanceImg(e.target.checked)}
                  id="enhanceQuality"
                  className="w-5 h-5 accent-emerald-600 rounded"
                />
                <label
                  htmlFor="enhanceQuality"
                  className="text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  🚀 High Quality Enhancement
                </label>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Art Style
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    "Realistic",
                    "Artistic",
                    "Cartoon",
                    "Sketch",
                    "Watercolor",
                    "Oil Painting",
                    "Digital Art",
                  ].map((styleOption) => (
                    <button
                      key={styleOption}
                      onClick={() => setStyle(styleOption)}
                      className={`px-3 py-2 text-xs rounded-lg transition-all text-center ${
                        style === styleOption
                          ? "bg-emerald-600 text-white shadow-md"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {styleOption}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={handleGenerateImages}
                  disabled={loading}
                  className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Generating...
                    </>
                  ) : (
                    <>🎨 Generate Images</>
                  )}
                </button>
              </div>

              {statusMsg && (
                <p className="text-sm text-emerald-700 mt-4 text-center font-medium">
                  {statusMsg}
                </p>
              )}
            </div>
          </div>
        </div>
        {/* Generated Images Grid - UPDATED TO SAME STYLE AS RESULT */}
        <div className=" md:flex-1  rounded-xl ">
          <h2 className="//text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-2 ">
            ✨ Result
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-2">
            {loading
              ? Array.from({ length: numImages }).map((_, i) => (
                  <div
                    key={i}
                    className="w-full aspect-square bg-slate-200 animate-pulse rounded-xl shadow-sm overflow-hidden"
                  >
                    <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 animate-pulse"></div>
                  </div>
                ))
              : editedImages.map((img, i) => (
                  <div
                    key={i}
                    className="group space-y-4 text-center bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-all border border-slate-100"
                  >
                    <div className="overflow-hidden rounded-xl shadow-md aspect-square">
                      <img
                        src={img}
                        alt={`Generated ${i + 1}`}
                        className="w-full h-full object-cover" // RESPONSIVE + FULL FIT!
                      />
                    </div>
                    <div className="flex gap-2 justify-center items-center">
                      {/* Download Button */}
                      <button
                        onClick={() =>
                          downloadImageBlob(img, `generated-${i + 1}.png`)
                        }
                        className="px-3 py-2 bg-slate-700 text-white rounded-md hover:bg-slate-800 transition-all font-medium shadow-sm text-sm flex items-center gap-1"
                      >
                        🡇 <span className="md:hidden">Download</span>
                      </button>

                      {/* Add Shadow Button */}
                      <Link
                        to={`/add-shadow/${encodeURIComponent(img)}`}
                        className="px-3 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-all font-medium shadow-sm text-sm flex items-center gap-1"
                      >
                        🖼️ <span className="md:hidden">Shadow</span>
                      </Link>

                      {/* Add Packshot Button */}
                      <Link
                        to={`/pack/${encodeURIComponent(img)}`}
                        className="px-3 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 transition-all font-medium shadow-sm text-sm flex items-center gap-1"
                      >
                        📦 <span className="md:hidden">Pack</span>
                      </Link>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </div>

      {/* {showAddShadow && <AddShadow url={imageUrl} />} */}
    </div>
  );
}

export default GenerateImage;
