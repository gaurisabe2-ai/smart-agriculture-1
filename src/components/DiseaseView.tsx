import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  FileImage,
  HelpCircle,
  Loader2,
  ScanSearch,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { Language, LeafAnalysisResult } from '../types';
import { COMMON_DISEASES } from '../data/agriData';
import { UI_COPY } from '../data/translations';

interface DiseaseViewProps {
  lang: Language;
  onScanComplete: (result: LeafAnalysisResult) => void;
}

export const DiseaseView: React.FC<DiseaseViewProps> = ({ lang, onScanComplete }) => {
  const t = UI_COPY[lang];
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [imageBase64, setImageBase64] = useState<string>('');
  const [mimeType, setMimeType] = useState<string>('image/jpeg');
  const [cropHint, setCropHint] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<LeafAnalysisResult | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setResult(null);

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError(
        lang === 'en'
          ? 'Please select a JPEG, PNG, or WebP leaf image.'
          : 'कृपया JPEG, PNG किंवा WebP स्वरूपातील पानाचा फोटो निवडा.'
      );
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError(
        lang === 'en'
          ? 'Image size must be under 5 MB.'
          : 'फोटोचा आकार ५ MB पेक्षा कमी असावा.'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const base64Part = dataUrl.split(',')[1] || '';
      setPreviewUrl(dataUrl);
      setImageBase64(base64Part);
      setMimeType(file.type);
    };
    reader.readAsDataURL(file);
  };

  const loadSampleImage = async (url: string, hint: string) => {
    setError('');
    setResult(null);
    setCropHint(hint);
    try {
      const resp = await fetch(url);
      const blob = await resp.blob();
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        const base64Part = dataUrl.split(',')[1] || '';
        setPreviewUrl(dataUrl);
        setImageBase64(base64Part);
        setMimeType(blob.type || 'image/jpeg');
      };
      reader.readAsDataURL(blob);
    } catch {
      setError('Unable to load sample image.');
    }
  };

  const handleAnalyze = async () => {
    if (!imageBase64) return;
    setError('');
    setAnalyzing(true);
    try {
      const resp = await fetch('/api/analyze-leaf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64,
          mimeType,
          cropHint,
          lang,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || 'Analysis failed.');
        return;
      }
      setResult(data.analysis);
      onScanComplete(data.analysis);
    } catch {
      setError(
        lang === 'en'
          ? 'Could not reach the AI scanner service. Please try again.'
          : 'AI सेवा उपलब्ध नाही. कृपया पुन्हा प्रयत्न करा.'
      );
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{t.disease.title}</h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t.disease.subtitle}</p>
      </div>

      {/* Scanner Panel */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-slate-900">{t.disease.uploadTitle}</h2>
            <p className="text-xs text-slate-600">{t.disease.uploadHint}</p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="hidden"
          />

          {previewUrl ? (
            <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-square max-h-[300px] mx-auto">
              <img
                src={previewUrl}
                alt="Uploaded crop leaf specimen"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-3 right-3 px-3 py-1.5 bg-white/95 hover:bg-white text-slate-900 text-xs font-semibold rounded-lg shadow-sm border border-slate-200"
              >
                {t.disease.choosePhoto}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full min-h-[210px] border-2 border-dashed border-slate-300 hover:border-emerald-600 rounded-xl p-6 flex flex-col items-center justify-center gap-3 text-center transition-colors bg-slate-50/70"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center">
                <Upload className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{t.disease.choosePhoto}</p>
                <p className="text-xs text-slate-500 mt-1">JPEG, PNG, WebP (Max 5 MB)</p>
              </div>
            </button>
          )}

          {/* Quick Test Samples */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <p className="text-xs font-medium text-slate-500">{t.disease.trySamplesLabel}</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  loadSampleImage('/src/assets/images/leaf_blight_sample_1796031064344.jpg', 'Tomato')
                }
                className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-600 text-xs font-medium text-slate-700 flex items-center justify-center gap-1.5"
              >
                <FileImage className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">{t.disease.sampleBlight}</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  loadSampleImage('/src/assets/images/leaf_healthy_sample_1796031064140.jpg', 'Soybean')
                }
                className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-600 text-xs font-medium text-slate-700 flex items-center justify-center gap-1.5"
              >
                <FileImage className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span className="truncate">{t.disease.sampleHealthy}</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              {t.disease.cropHintLabel}
            </label>
            <input
              type="text"
              value={cropHint}
              onChange={(e) => setCropHint(e.target.value)}
              placeholder={t.disease.cropHintPlaceholder}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-700"
            />
          </div>

          <button
            type="button"
            disabled={!imageBase64 || analyzing}
            onClick={handleAnalyze}
            className="w-full min-h-[48px] px-5 py-3 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            {analyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.disease.analyzing}</span>
              </>
            ) : (
              <>
                <ScanSearch className="w-4 h-4" />
                <span>{t.disease.analyzeBtn}</span>
              </>
            )}
          </button>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 leading-relaxed">
              {error}
            </div>
          )}
        </div>

        {/* Result Panel */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          {!result && !analyzing && (
            <div className="py-12 text-center space-y-3 max-w-md mx-auto">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mx-auto">
                <ShieldCheck className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">{t.disease.resultHeading}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {lang === 'en'
                  ? 'Select a crop leaf image or click one of the sample leaf buttons on the left, then run AI leaf analysis to inspect symptoms, prevention, and safe crop care.'
                  : 'डावीकडून पिकाच्या पानाचा फोटो निवडा किंवा नमुना पानांवर क्लिक करा आणि AI तपासणी सुरू करा.'}
              </p>
            </div>
          )}

          {analyzing && (
            <div className="py-16 text-center space-y-3">
              <Loader2 className="w-8 h-8 text-emerald-700 animate-spin mx-auto" />
              <p className="text-sm font-medium text-slate-700">{t.disease.analyzing}</p>
            </div>
          )}

          {result && !analyzing && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-500">
                    {result.detectedCrop} · {result.confidenceLevel} Confidence · {result.severity}
                  </p>
                  <h2 className="text-2xl font-bold text-slate-900">{result.diseaseName}</h2>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold shrink-0 ${
                    result.status === 'healthy'
                      ? 'text-emerald-700'
                      : result.status === 'diseased'
                      ? 'text-amber-700'
                      : 'text-slate-600'
                  }`}
                >
                  {result.status === 'healthy' ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : result.status === 'diseased' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : (
                    <HelpCircle className="w-5 h-5" />
                  )}
                  <span className="capitalize">{result.status}</span>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{result.summary}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                {result.symptoms.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {t.disease.symptomsHeading}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                      {result.symptoms.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.causes.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {t.disease.causesHeading}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                      {result.causes.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {result.preventionSteps.length > 0 && (
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {t.disease.preventionHeading}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-700 list-disc pl-4">
                    {result.preventionSteps.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                {result.organicManagement.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-emerald-900">
                      {t.disease.organicHeading}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                      {result.organicManagement.map((o, i) => (
                        <li key={i}>{o}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.chemicalManagement.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {t.disease.chemicalHeading}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-4">
                      {result.chemicalManagement.map((ch, i) => (
                        <li key={i}>{ch}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <p className="pt-4 border-t border-slate-100 text-xs text-slate-500">
                {t.disease.safetyNote}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Common Crop Diseases Reference */}
      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{t.disease.commonDiseasesHeading}</h2>
          <p className="text-sm text-slate-600 mt-1">{t.disease.commonDiseasesSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMMON_DISEASES.map((d) => (
            <article
              key={d.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">
                    {t.disease.affectedLabel}: {d.affectedCrops[lang]}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">{d.name[lang]}</h3>
                </div>
                <span
                  className={`text-xs font-semibold shrink-0 ${
                    d.severity === 'High' ? 'text-red-700' : 'text-amber-700'
                  }`}
                >
                  {d.severity}
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{d.symptoms[lang]}</p>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-xs font-semibold text-slate-900">{t.disease.preventionHeading}</p>
                <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                  {d.prevention[lang].map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-emerald-900 mb-1">
                  {lang === 'en' ? 'Management' : 'नियंत्रण उपाय'}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{d.management[lang]}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
