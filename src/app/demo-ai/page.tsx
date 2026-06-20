"use client";

import React, { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";
import {
  BrainCircuit,
  Waves,
  Ruler,
  Loader2,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

const containerVar: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVar: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

interface PredictionResult {
  description: string;
  flood_level: string;
  class_probability: {
    class_0_normal: number;
    class_1_waspada: number;
    class_2_siaga: number;
    class_3_awas: number;
  };
}

export default function AITestingPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    curah_hujan: "",
    debit_air: "",
    tinggi_muka_air: "",
  });

  const handlePredict = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch(
        "https://sicitra-banjir-ai.onrender.com/api/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            curah_hujan: parseFloat(formData.curah_hujan),
            debit_air: parseFloat(formData.debit_air),
            tinggi_muka_air: parseFloat(formData.tinggi_muka_air),
          }),
        },
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setResult(data.prediction);
      } else {
        setError(data.message || "Gagal memproses data. Silakan coba lagi.");
      }
    } catch {
      setError("Terjadi kesalahan koneksi ke server AI.");
    } finally {
      setLoading(false);
    }
  };

  const getLevelColor = (levelString: string) => {
    const level = levelString.toLowerCase();
    if (level.includes("normal"))
      return "text-emerald-600 bg-emerald-50 border-emerald-200";
    if (level.includes("waspada"))
      return "text-amber-600 bg-amber-50 border-amber-200";
    if (level.includes("siaga 2") || level.includes("siaga"))
      return "text-orange-600 bg-orange-50 border-orange-200";
    if (level.includes("awas"))
      return "text-rose-600 bg-rose-50 border-rose-200";
    return "text-blue-600 bg-blue-50 border-blue-200";
  };

  return (
    // FIX SCROLL & RESPONSIVE: Penambahan overflow-y-auto, overflow-x-hidden, dan pb-24 untuk area scroll yang aman
    <div className="min-h-screen h-full w-full pt-24 md:pt-32 pb-24 bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 relative overflow-y-auto overflow-x-hidden">
      {/* Background Noise Detail */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-0 mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 pt-4 md:pt-10">
        {/* HEADER */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={containerVar}
          className="mb-10 md:mb-16 border-b border-slate-200 pb-8 md:pb-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="overflow-hidden">
              <motion.span
                variants={itemVar}
                className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-4 flex items-center gap-2"
              >
                <BrainCircuit size={14} className="text-blue-600" /> Pusat
                Pengujian Sistem AI
              </motion.span>
              <motion.h1
                variants={itemVar}
                className="text-4xl sm:text-5xl md:text-7xl font-medium tracking-tighter text-slate-900 leading-tight pb-2"
              >
                Simulasi <br />{" "}
                <span className="text-slate-900">Prediksi Banjir.</span>
              </motion.h1>
            </div>
            <motion.div
              variants={itemVar}
              className="flex flex-col gap-2 text-left md:text-right items-start md:items-end pb-2"
            >
              <p className="text-slate-500 max-w-sm text-xs md:text-sm leading-relaxed">
                Uji coba model Kecerdasan Buatan (Machine Learning) Citra
                Banjir.
                <br />
                Masukkan parameter hidrologi untuk melihat prediksi status
                siaga.
              </p>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* PANDUAN & INFORMASI - Kiri */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-8"
          >
            <div className="bg-slate-50 p-6 md:p-8 border border-slate-100 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 opacity-5 pointer-events-none">
                <BrainCircuit width="150" height="150" />
              </div>

              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-6 flex items-center gap-2 relative z-10">
                Cara Kerja Model
              </h3>
              <ul className="space-y-6 relative z-10">
                <li className="flex gap-4">
                  <span className="text-blue-600 font-mono text-sm mt-0.5">
                    01
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Input Data Sensor
                    </p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Masukkan simulasi angka Curah Hujan (mm), Debit Air
                      (m³/s), dan Tinggi Muka Air (m).
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-blue-600 font-mono text-sm mt-0.5">
                    02
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Analisis Machine Learning
                    </p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Model AI kami akan memproses ketiga variabel tersebut
                      secara simultan menggunakan algoritma klasifikasi.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-blue-600 font-mono text-sm mt-0.5">
                    03
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Hasil Prediksi Interaktif
                    </p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Sistem akan mengeluarkan tingkat risiko banjir beserta
                      persentase probabilitas dari setiap kelas.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* FORM & RESULT - Kanan */}
          <motion.div
            className="lg:col-span-8 flex flex-col gap-6"
            variants={containerVar}
            initial="hidden"
            animate="show"
          >
            {/* FORM INPUT */}
            <div className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
              <form onSubmit={handlePredict} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
                  {/* Curah Hujan */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-slate-500">
                      <CloudRain size={14} className="text-blue-500" /> Curah
                      Hujan
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.01"
                        required
                        placeholder="Cth: 50"
                        className="w-full p-3.5 md:p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all pr-12"
                        value={formData.curah_hujan}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            curah_hujan: e.target.value,
                          })
                        }
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                        mm
                      </span>
                    </div>
                  </div>

                  {/* Debit Air */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-slate-500">
                      <Waves size={14} className="text-cyan-500" /> Debit Air
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.01"
                        required
                        placeholder="Cth: 25.5"
                        className="w-full p-3.5 md:p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all pr-12"
                        value={formData.debit_air}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            debit_air: e.target.value,
                          })
                        }
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                        m³/s
                      </span>
                    </div>
                  </div>

                  {/* Tinggi Muka Air */}
                  <div className="space-y-2 sm:col-span-2 md:col-span-1">
                    <label className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-slate-500">
                      <Ruler size={14} className="text-emerald-500" /> Tinggi
                      Muka Air
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        step="0.01"
                        required
                        placeholder="Cth: 0.85"
                        className="w-full p-3.5 md:p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all pr-12"
                        value={formData.tinggi_muka_air}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            tinggi_muka_air: e.target.value,
                          })
                        }
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                        m
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-slate-900 hover:bg-blue-700 text-white font-bold uppercase text-[11px] md:text-xs tracking-widest py-4 rounded-xl shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />{" "}
                      MENGANALISIS...
                    </>
                  ) : (
                    <>
                      <BrainCircuit size={16} /> JALANKAN PREDIKSI AI
                    </>
                  )}
                </button>
              </form>

              {error && (
                <div className="mt-5 p-4 bg-rose-50 text-rose-600 text-sm font-bold rounded-xl flex items-center gap-2 border border-rose-100">
                  <AlertTriangle size={18} className="shrink-0" />{" "}
                  <span className="leading-tight">{error}</span>
                </div>
              )}
            </div>

            {/* HASIL PREDIKSI */}
            <AnimatePresence>
              {result && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col gap-6 mb-10"
                >
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                    <CheckCircle2 size={20} className="text-emerald-500" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">
                      Hasil Analisis Model
                    </h3>
                  </div>

                  <div
                    className={`p-5 md:p-6 rounded-xl border ${getLevelColor(result.flood_level)} flex flex-col justify-between items-start gap-4`}
                  >
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-1">
                        Status Prediksi
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                        {result.flood_level}
                      </h2>
                      <p className="text-xs sm:text-sm font-medium mt-2 opacity-90 leading-relaxed">
                        {result.description}
                      </p>
                    </div>
                  </div>

                  {/* PROBABILITAS / CONFIDENCE SCORE */}
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">
                      Probabilitas Kelas (Confidence Score)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                      {/* Normal */}
                      <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-600">
                          Normal
                        </span>
                        <span className="text-sm font-mono font-bold text-slate-900">
                          {(
                            result.class_probability.class_0_normal * 100
                          ).toFixed(2)}
                          %
                        </span>
                      </div>

                      {/* Waspada */}
                      <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-600">
                          Waspada
                        </span>
                        <span className="text-sm font-mono font-bold text-slate-900">
                          {(
                            result.class_probability.class_1_waspada * 100
                          ).toFixed(2)}
                          %
                        </span>
                      </div>

                      {/* Siaga */}
                      <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-600">
                          Siaga
                        </span>
                        <span className="text-sm font-mono font-bold text-slate-900">
                          {(
                            result.class_probability.class_2_siaga * 100
                          ).toFixed(2)}
                          %
                        </span>
                      </div>

                      {/* Awas */}
                      <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-100 flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-600">
                          Awas
                        </span>
                        <span className="text-sm font-mono font-bold text-slate-900">
                          {(
                            result.class_probability.class_3_awas * 100
                          ).toFixed(2)}
                          %
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Komponen Ikon Hujan Buatan Manual untuk Form
function CloudRain({ size, className }: { size: number; className: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="M16 14v6" />
      <path d="M8 14v6" />
      <path d="M12 16v6" />
    </svg>
  );
}
