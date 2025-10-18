import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { createPackshot } from "../api/packshotAPI";
import ResultCard from "../components/ResultCard";

const apiKey = import.meta.env.VITE_BRIA_API_KEY;

const PackshotCreator = () => {
  const [bgColor, setBgColor] = useState("#000000");
  const [sku, setSku] = useState("");
  const [forceRmbg, setForceRmbg] = useState(false);
  const [contentMod, setContentMod] = useState(false);
  const [editedImage, setEditedImage] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const [pendingUrls, setPendingUrls] = useState([]);
  const { img } = useParams();
  const url = decodeURIComponent(img || "");

  const handleCreatePackshot = async () => {
    if (!url || !apiKey) return;

    try {
      setStatusMsg("Processing...");
      setPendingUrls([url]);
      const result = await createPackshot(
        apiKey,
        url,
        bgColor,
        sku || null,
        forceRmbg,
        contentMod
      );

      setEditedImage(result.result_url);
      setStatusMsg("✨ Packshot created!");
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
                📦 Packshot Studio
              </h3>

              {/* Background Color */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Background Color
                </label>
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="w-full h-12 border-2 border-slate-300 rounded-lg cursor-pointer p-1"
                />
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
                  onClick={handleCreatePackshot}
                  disabled={pendingUrls.length > 0}
                  className="w-full px-6 py-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  ✨ Create Packshot
                </button>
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

export default PackshotCreator;
