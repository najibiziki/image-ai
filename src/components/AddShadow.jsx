import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { addShadow } from "../api/addShadowAPI";
import ResultCard from "../components/ResultCard";
const apiKey = import.meta.env.VITE_BRIA_API_KEY;

const AddShadow = () => {
  const [shadowType, setShadowType] = useState("regular");
  const [shadowColor, setShadowColor] = useState("#000000");
  const [shadowIntensity, setShadowIntensity] = useState(60);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(15);
  const [shadowBlur, setShadowBlur] = useState(0);
  const [shadowWidth, setShadowWidth] = useState(null);
  const [shadowHeight, setShadowHeight] = useState(70);
  const [useTransparentBg, setUseTransparentBg] = useState(true);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [sku, setSku] = useState("");
  const [forceRmbg, setForceRmbg] = useState(false);
  const [contentMod, setContentMod] = useState(false);
  const [editedImage, setEditedImage] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [pendingUrls, setPendingUrls] = useState([]);
  const { img } = useParams();
  const url = decodeURIComponent(img);

  const handleAddShadow = async () => {
    if (!url || !apiKey) return;
    try {
      setPendingUrls([url]);

      const result = await addShadow(
        apiKey,
        null,
        url,
        shadowType,
        useTransparentBg ? null : bgColor,
        shadowColor,
        [offsetX, offsetY],
        shadowIntensity,
        shadowBlur,
        shadowType === "float" ? shadowWidth : null,
        shadowType === "float" ? shadowHeight : 70,
        sku || null,
        forceRmbg,
        contentMod
      );
      setEditedImage(result.result_url);
    } catch (error) {
      setStatusMsg(`Error: ${error.message}`);
    } finally {
      setPendingUrls([]);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-12 px-4 text-slate-700">
      <div className="w-full max-w-6xl space-y-10">
        {/* 🔥 NICE BACK BUTTON */}
        <Link
          to={".."}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-all font-medium shadow-sm"
        >
          ← Back
        </Link>

        <div className="grid md:grid-cols-2 gap-8">
          {/* LEFT: Enhanced Controls */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <h3 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
                🌓 Shadow Studio
              </h3>

              {/* Shadow Type */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Shadow Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {["Regular", "Float"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setShadowType(type.toLowerCase())}
                      className={`px-4 py-3 text-sm rounded-lg transition-all ${
                        shadowType === type.toLowerCase()
                          ? "bg-emerald-600 text-white shadow-md"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shadow Color */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Shadow Color
                </label>
                <input
                  type="color"
                  value={shadowColor}
                  onChange={(e) => setShadowColor(e.target.value)}
                  className="w-full h-12 border-2 border-slate-300 rounded-lg cursor-pointer p-1"
                />
              </div>

              {/* Core Controls Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className=" text-sm font-semibold text-slate-700 mb-2 flex items-center justify-between">
                    Intensity:{" "}
                    <span className="text-emerald-600">{shadowIntensity}</span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={shadowIntensity}
                    onChange={(e) => setShadowIntensity(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>
                <div>
                  <label className=" text-sm font-semibold text-slate-700 mb-2 flex items-center justify-between">
                    Blur: <span className="text-emerald-600">{shadowBlur}</span>
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={shadowBlur}
                    onChange={(e) => setShadowBlur(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>
              </div>

              {/* Offset Controls */}
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <label className=" text-sm font-semibold text-slate-700 mb-2 flex items-center justify-between">
                    X Offset:{" "}
                    <span className="text-emerald-600">{offsetX}px</span>
                  </label>
                  <input
                    type="range"
                    min={-200}
                    max={200}
                    value={offsetX}
                    onChange={(e) => setOffsetX(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>
                <div>
                  <label className=" text-sm font-semibold text-slate-700 mb-2 flex items-center justify-between">
                    Y Offset:{" "}
                    <span className="text-emerald-600">{offsetY}px</span>
                  </label>
                  <input
                    type="range"
                    min={-200}
                    max={200}
                    value={offsetY}
                    onChange={(e) => setOffsetY(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                  />
                </div>
              </div>

              {/* Float Dimensions */}
              {shadowType === "float" && (
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      value={shadowWidth || ""}
                      onChange={(e) => setShadowWidth(Number(e.target.value))}
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      value={shadowHeight}
                      onChange={(e) => setShadowHeight(Number(e.target.value))}
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-400"
                    />
                  </div>
                </div>
              )}

              {/* Background Options */}
              <div className="space-y-4 mb-6">
                <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <input
                    type="checkbox"
                    checked={useTransparentBg}
                    onChange={(e) => setUseTransparentBg(e.target.checked)}
                    className="w-5 h-5 accent-emerald-600 rounded"
                  />
                  <span className="text-sm font-semibold text-slate-700">
                    🌓 Transparent Background
                  </span>
                </label>

                {!useTransparentBg && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Background Color
                    </label>
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-full h-12 border-2 border-slate-300 rounded-lg cursor-pointer p-1"
                    />
                  </div>
                )}
              </div>

              {/* Advanced Options */}
              <div className="p-4 bg-slate-50 rounded-lg mb-6">
                <h4 className="text-sm font-semibold text-slate-700 mb-3">
                  Advanced
                </h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={forceRmbg}
                        onChange={(e) => setForceRmbg(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600 rounded"
                      />
                      🔄 Force Remove Background
                    </label>
                  </div>
                  <div>
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={contentMod}
                        onChange={(e) => setContentMod(e.target.checked)}
                        className="w-4 h-4 accent-emerald-600 rounded"
                      />
                      🛡️ Content Moderation
                    </label>
                  </div>
                </div>
              </div>

              {/* SKU */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  SKU
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-400"
                  placeholder="Enter SKU..."
                />
              </div>

              {/* MAIN ACTION BUTTON */}
              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={handleAddShadow}
                  disabled={pendingUrls.length > 0}
                  className="w-full px-6 py-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  ✨ Apply Shadow
                </button>
                {statusMsg && (
                  <p className="text-sm text-emerald-700 text-center font-medium">
                    {statusMsg}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Enhanced Preview */}
          <div className="space-y-6">
            <ResultCard editedImage={editedImage} pendingUrls={pendingUrls} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddShadow;
