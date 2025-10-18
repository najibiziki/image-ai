import React, { useEffect, useState } from "react";
import { downloadImageBlob } from "../utils/download";

const ResultCard = ({ editedImage, pendingUrls }) => {
  const [showImage, setShowImage] = useState(Boolean(editedImage));

  // Update visibility when editedImage changes
  useEffect(() => {
    setShowImage(Boolean(editedImage));
  }, [editedImage]);

  // Hide image immediately when processing starts
  useEffect(() => {
    if (pendingUrls.length > 0) {
      setShowImage(false);
    }
  }, [pendingUrls]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-2xl font-semibold text-slate-800 mb-6 flex items-center gap-2">
        ✨ Result
      </h3>

      {showImage && editedImage && (
        <div className="space-y-4 text-center">
          <div className="overflow-hidden rounded-xl shadow-md">
            <img
              src={editedImage}
              alt="With Shadow"
              className="w-full h-auto object-contain mx-auto"
            />
          </div>
          <button
            onClick={() => downloadImageBlob(editedImage, "shadow.png")}
            className="w-full px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-all font-medium shadow-sm"
          >
            ⬇️ Download Final Image
          </button>
        </div>
      )}

      {pendingUrls.length > 0 && (
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm font-medium flex items-center gap-2">
            ⏳ Processing... Please wait
          </p>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
