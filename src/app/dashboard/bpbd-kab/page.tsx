"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  MapPinned,
  Users,
  Calendar,
  Home,
  Building2,
  UserMinus,
  ActivitySquare,
  Waves,
  Loader2,
} from "lucide-react";
import Cookies from "js-cookie";

interface RegionData {
  alertStatus: string;
  familyCount: number;
  evacueeCount: number;
  deathCount: number;
  injuredCount: number;
  submergedHouses: number;
  heavilyDamagedHouses: number;
  damagedPublicFacilities: number;
  damagedWorshipPlaces: number;
}

export default function BPBDDashboardHome() {
  const [currentDate, setCurrentDate] = useState("");
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [regionStats, setRegionStats] = useState({
    titikTerdampak: 0,
    totalKK: 0,
    totalPengungsi: 0,
    totalMeninggal: 0,
    totalLuka: 0,
    rumahTerendam: 0,
    rumahRusak: 0,
    fasum: 0,
    ibadah: 0,
  });

  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true);
    try {
      const token = Cookies.get("auth_token");
      const headers = {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      };

      const resRegions = await fetch(`${API_URL}/regions`, {
        method: "GET",
        headers,
        cache: "no-store",
      });

      if (resRegions.ok) {
        const regionsJson = await resRegions.json();
        const regions: RegionData[] =
          regionsJson.data?.items || regionsJson.data || [];

        let titik = 0,
          kk = 0,
          pengungsi = 0,
          meninggal = 0,
          luka = 0;
        let terendam = 0,
          rusak = 0,
          fasum = 0,
          ibadah = 0;

        regions.forEach((r) => {
          if (r.alertStatus === "RAWAN_BANJIR") titik++;
          kk += r.familyCount || 0;
          pengungsi += r.evacueeCount || 0;
          meninggal += r.deathCount || 0;
          luka += r.injuredCount || 0;
          terendam += r.submergedHouses || 0;
          rusak += r.heavilyDamagedHouses || 0;
          fasum += r.damagedPublicFacilities || 0;
          ibadah += r.damagedWorshipPlaces || 0;
        });

        setRegionStats({
          titikTerdampak: titik,
          totalKK: kk,
          totalPengungsi: pengungsi,
          totalMeninggal: meninggal,
          totalLuka: luka,
          rumahTerendam: terendam,
          rumahRusak: rusak,
          fasum: fasum,
          ibadah: ibadah,
        });
      }
    } catch (error) {
      console.error("Gagal memuat data dashboard BPBD Kab Bandung:", error);
    } finally {
      setIsLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    setIsMounted(true);
    setCurrentDate(
      new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
    fetchDashboardData();
  }, [fetchDashboardData]);

  const formatNum = (num: number) => num.toLocaleString("id-ID");

  if (!isMounted) return null;

  return (
    <div className="flex flex-col gap-6 p-4 pb-12 sm:p-6 lg:pb-8 w-full max-w-350 mx-auto animate-in fade-in duration-500">
      {/* HEADER */}
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-black uppercase tracking-tight text-blue-950">
            Situasi Terkini
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500 italic">
            Kabupaten Bandung • Ringkasan Data Kebencanaan
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-widest text-slate-600 shadow-sm sm:w-auto transition-colors hover:border-blue-200">
          <Calendar size={14} className="text-blue-600" />
          <span>{currentDate}</span>
        </div>
      </div>

      {/* SECTION 1: OVERVIEW KORBAN & TITIK (3 Kolom) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-6 border-l-4 border-l-amber-500 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
              Titik Rawan Banjir
            </p>
            <div className="p-2 bg-amber-50 rounded-lg text-amber-500">
              <MapPinned size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-black text-blue-950">
              {isLoading ? (
                <Loader2 size={24} className="animate-spin text-slate-300" />
              ) : (
                formatNum(regionStats.titikTerdampak)
              )}
            </h3>
            {!isLoading && (
              <span className="text-xs font-bold text-slate-400 uppercase">
                Kawasan
              </span>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 border-l-4 border-l-blue-600 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
              Warga Mengungsi
            </p>
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Users size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-black text-blue-950">
              {isLoading ? (
                <Loader2 size={24} className="animate-spin text-slate-300" />
              ) : (
                formatNum(regionStats.totalPengungsi)
              )}
            </h3>
            {!isLoading && (
              <span className="text-xs font-bold text-slate-400 uppercase">
                Jiwa
              </span>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 border-l-4 border-l-rose-600 shadow-sm flex flex-col justify-between sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
              Statistik Korban Jiwa
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-1.5 mb-1 text-rose-600">
                <UserMinus size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Meninggal
                </span>
              </div>
              <span className="text-2xl font-black text-blue-950">
                {isLoading ? "-" : formatNum(regionStats.totalMeninggal)}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1 text-amber-500">
                <ActivitySquare size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Luka-Luka
                </span>
              </div>
              <span className="text-2xl font-black text-blue-950">
                {isLoading ? "-" : formatNum(regionStats.totalLuka)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: KERUSAKAN INFRASTRUKTUR (4 Kolom) */}
      <div className="mt-2">
        <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 px-1">
          Data Kerusakan Infrastruktur Terkini
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-center items-center text-center">
            <div className="p-3 bg-cyan-50 text-cyan-600 rounded-full mb-3">
              <Waves size={20} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
              Rumah Terendam
            </p>
            <p className="text-2xl font-black text-blue-950">
              {isLoading ? "-" : formatNum(regionStats.rumahTerendam)}{" "}
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-center items-center text-center">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-full mb-3">
              <Home size={20} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
              Rusak Parah
            </p>
            <p className="text-2xl font-black text-blue-950">
              {isLoading ? "-" : formatNum(regionStats.rumahRusak)}{" "}
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-center items-center text-center">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-full mb-3">
              <Building2 size={20} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
              Fasilitas Umum
            </p>
            <p className="text-2xl font-black text-blue-950">
              {isLoading ? "-" : formatNum(regionStats.fasum)}{" "}
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-center items-center text-center">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-full mb-3">
              <Building2 size={20} />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
              Tempat Ibadah
            </p>
            <p className="text-2xl font-black text-blue-950">
              {isLoading ? "-" : formatNum(regionStats.ibadah)}{" "}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
