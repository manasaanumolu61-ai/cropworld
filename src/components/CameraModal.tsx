import React, { useRef, useEffect, useState } from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { Camera, X, RefreshCw, AlertCircle } from 'lucide-react';

interface CameraModalProps {
  language: Language;
  onCapture: (base64: string) => void;
  onClose: () => void;
}

export const CameraModal: React.FC<CameraModalProps> = ({ language, onCapture, onClose }) => {
  const t = translations[language];
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let activeStream: MediaStream | null = null;

    async function initCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false
        });
        activeStream = mediaStream;
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.warn("Camera access error:", err);
        setError("Camera permission denied or camera device not found.");
      }
    }

    initCamera();

    return () => {
      if (activeStream) {
        activeStream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleTakePhoto = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      onCapture(dataUrl);
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-emerald-500/40 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
        <div className="p-4 bg-emerald-950 border-b border-emerald-800 flex items-center justify-between text-white">
          <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
            <Camera className="w-5 h-5 text-emerald-400" />
            {t.cameraModalTitle}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-emerald-800 hover:bg-emerald-700 text-emerald-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="relative bg-black aspect-video flex items-center justify-center overflow-hidden">
          {error ? (
            <div className="p-6 text-center text-red-400">
              <AlertCircle className="w-10 h-10 mx-auto mb-2 text-red-500" />
              <p className="text-xs font-semibold">{error}</p>
            </div>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          )}
        </div>

        <div className="p-4 bg-gray-950 border-t border-gray-800 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-gray-300 bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            {t.cancel}
          </button>
          <button
            onClick={handleTakePhoto}
            disabled={!!error}
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-700 shadow-lg flex items-center gap-2 transition-all cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span>{t.takePhoto}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
