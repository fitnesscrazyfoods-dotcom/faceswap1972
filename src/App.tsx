/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Upload, Video, Image as ImageIcon, Loader2 } from 'lucide-react';

export default function App() {
  const [photo, setPhoto] = useState<File | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setVideo(e.target.files[0]);
    }
  };

  const handleProcess = async () => {
    if (!photo || !video) return;
    setIsProcessing(true);
    
    try {
      const response = await fetch("/api/swap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          photo: photo.name,
          video: video.name
        }),
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.error("Error processing swap:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans text-gray-900">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-medium tracking-tight">Face Swap Video App</h1>
        <p className="text-gray-500">Téléversez votre photo et votre vidéo pour commencer.</p>
      </header>

      <div className="mx-auto max-w-4xl grid gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <label className="mb-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 py-10 hover:border-blue-500">
            <ImageIcon className="text-gray-400" size={48} />
            <span className="text-sm font-medium text-gray-700">
              {photo ? photo.name : 'Sélectionner une photo'}
            </span>
            <input type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
          </label>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <label className="mb-4 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 py-10 hover:border-blue-500">
            <Video className="text-gray-400" size={48} />
            <span className="text-sm font-medium text-gray-700">
              {video ? video.name : 'Sélectionner une vidéo'}
            </span>
            <input type="file" className="hidden" accept="video/*" onChange={handleVideoUpload} />
          </label>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={handleProcess}
          disabled={!photo || !video || isProcessing}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-8 py-3 text-white transition hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isProcessing ? (
            <>
              <Loader2 className="animate-spin" />
              Traitement en cours...
            </>
          ) : (
            <>
              <Upload />
              Générer la vidéo
            </>
          )}
        </button>
      </div>
    </div>
  );
}

