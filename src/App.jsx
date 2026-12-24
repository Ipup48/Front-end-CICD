import React, { useState } from 'react';
import {
  MapPin,
  ChevronLeft,
  ChevronDown,
  Bus,
  Volume2,
  VolumeX,
  Map as MapIcon,
  Crosshair,
  Plus,
  Minus,
  Users,
  CheckCircle2,
  AlertCircle,
  Navigation,
  Layers
} from 'lucide-react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// ข้อมูลจำลองจุดจอด (P1 - P16) ภายในมหาวิทยาลัยราชภัฏนครปฐม (พิกัดโดยประมาณ)
const STOPS = [
  { id: 'P1', name: 'ประตู 1 (หน้ามอ)', lat: 13.8398, lng: 100.0245 },
  { id: 'P2', name: 'อาคารเฉลิมพระเกียรติ', lat: 13.8388, lng: 100.0258 },
  { id: 'P3', name: 'คณะมนุษยศาสตร์ฯ', lat: 13.8365, lng: 100.0282 },
  { id: 'P4', name: 'อาคารเรียนรวม', lat: 13.8395, lng: 100.0285 },
  { id: 'P5', name: 'สำนักวิทยบริการ (หอสมุด)', lat: 13.8375, lng: 100.0298 },
  { id: 'P6', name: 'สนามกีฬา / โรงยิม', lat: 13.8415, lng: 100.0308 },
  { id: 'P7', name: 'คณะวิทยาศาสตร์ฯ', lat: 13.8380, lng: 100.0325 },
  { id: 'P8', name: 'คณะวิทยาการจัดการ', lat: 13.8388, lng: 100.0342 },
  { id: 'P9', name: 'หอพักนักศึกษา A', lat: 13.8335, lng: 100.0355 },
  { id: 'P10', name: 'หอพักนักศึกษา B', lat: 13.8338, lng: 100.0378 },
  { id: 'P11', name: 'คณะครุศาสตร์', lat: 13.8385, lng: 100.0352 },
  { id: 'P12', name: 'ศูนย์ภาษา', lat: 13.8402, lng: 100.0320 },
  { id: 'P13', name: 'โรงอาหารกลาง', lat: 13.8355, lng: 100.0290 },
  { id: 'P14', name: 'สระน้ำกลางมอ', lat: 13.8352, lng: 100.0305 },
  { id: 'P15', name: 'อาคาร 15 (ตึกแดง)', lat: 13.8382, lng: 100.0272 },
  { id: 'P16', name: 'คณะพยาบาลศาสตร์', lat: 13.8362, lng: 100.0315 },
];

// เส้นทางเดินรถหลัก (Polyline)
const ROUTE_COORDS = [
  [13.8398, 100.0245],
  [13.8388, 100.0258],
  [13.8365, 100.0282],
  [13.8355, 100.0290],
  [13.8352, 100.0305],
  [13.8362, 100.0315],
  [13.8380, 100.0325],
  [13.8388, 100.0342],
  [13.8385, 100.0352],
  [13.8338, 100.0378],
  [13.8335, 100.0355],
  [13.8380, 100.0325],
  [13.8402, 100.0320],
  [13.8415, 100.0308],
  [13.8395, 100.0285],
  [13.8382, 100.0272],
  [13.8388, 100.0258],
  [13.8398, 100.0245],
];

// ข้อมูลจำลองรถราง (T1 - T4)
const TRAMS = [
  {
    id: 'T1',
    direction: 'วิ่งวนขวา (ตามเข็ม)',
    driver: 'สมชาย ใจดี',
    seatsUsed: 9,
    seatsTotal: 15,
    status: 'ว่าง',
    etaP4: '10 นาที',
    color: '#2563eb', // Blue
    bgLight: 'bg-blue-50',
    textColor: 'text-blue-600',
    lat: 13.8401,
    lng: 100.0321,
  },
  {
    id: 'T2',
    direction: 'วิ่งวนซ้าย (ทวนเข็ม)',
    driver: 'วิชัย สู้ศึก',
    seatsUsed: 15,
    seatsTotal: 15,
    status: 'เต็ม',
    etaP4: '3 นาที',
    color: '#ea580c', // Orange
    bgLight: 'bg-orange-50',
    textColor: 'text-orange-600',
    lat: 13.8342,
    lng: 100.0376,
  },
  {
    id: 'T3',
    direction: 'วิ่งวนขวา (ตามเข็ม)',
    driver: 'กิตติพงษ์ มีสุข',
    seatsUsed: 8,
    seatsTotal: 15,
    status: 'ว่าง',
    etaP4: '1 นาที',
    color: '#16a34a', // Green
    bgLight: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    lat: 13.8392,
    lng: 100.0259,
  },
  {
    id: 'T4',
    direction: 'วิ่งวนซ้าย (ทวนเข็ม)',
    driver: 'ยังไม่ระบุคนขับ',
    seatsUsed: 6,
    seatsTotal: 15,
    status: 'ว่าง',
    etaP4: '6 นาที',
    color: '#7c3aed', // Purple
    bgLight: 'bg-purple-50',
    textColor: 'text-purple-600',
    lat: 13.8380,
    lng: 100.0327,
  },
];

// สร้าง Custom Icon สำหรับรถรางบนแผนที่
const createTramIcon = (tram) => {
  return L.divIcon({
    className: 'custom-tram-icon',
    html: `
      <div style="position: relative; display: flex; flex-direction: column; align-items: center;">
        <div style="
          position: absolute;
          top: -8px;
          right: -8px;
          background: ${tram.color};
          color: white;
          font-size: 10px;
          font-weight: bold;
          padding: 1px 5px;
          border-radius: 999px;
          border: 2px solid white;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        ">${tram.seatsUsed}</div>
        <div style="
          background: ${tram.color};
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid white;
          box-shadow: 0 4px 10px rgba(0,0,0,0.25);
          color: white;
        ">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>
        </div>
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
};

// สร้าง Custom Icon สำหรับจุดจอดบนแผนที่
const createStopIcon = (stop, isSelected) => {
  return L.divIcon({
    className: 'custom-stop-icon',
    html: `
      <div style="
        background: ${isSelected ? '#2563eb' : 'white'};
        color: ${isSelected ? 'white' : '#1e40af'};
        font-weight: 700;
        font-size: ${isSelected ? '11px' : '9px'};
        padding: ${isSelected ? '3px 7px' : '2px 5px'};
        border-radius: 999px;
        border: 2px solid ${isSelected ? '#ffffff' : '#3b82f6'};
        box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        white-space: nowrap;
        transform: translate(-50%, -50%);
      ">
        ${stop.id}
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
};

export default function App() {
  const [activeTab, setActiveTab] = useState('call'); // 'call' | 'running' | 'stops'
  const [origin, setOrigin] = useState('P4');
  const [destination, setDestination] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [gpsEnabled, setGpsEnabled] = useState(false);
  const [mapInstance, setMapInstance] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [requested, setRequested] = useState(false);

  const selectedOrigin = STOPS.find((s) => s.id === origin);

  const handleCallTram = () => {
    setRequested(true);
    setTimeout(() => setRequested(false), 3000);
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-100 font-sans text-slate-800">
      {/* แผนที่เต็มหน้าจอ */}
      <MapContainer
        center={[13.8378, 100.0308]}
        zoom={16}
        zoomControl={false}
        className="w-full h-full z-0"
        ref={setMapInstance}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* เส้นทางเดินรถสีน้ำเงิน */}
        <Polyline
          positions={ROUTE_COORDS}
          pathOptions={{
            color: '#2563eb',
            weight: 5,
            opacity: 0.9,
            lineJoin: 'round',
          }}
        />

        {/* หมุดจุดจอด P1-P16 */}
        {STOPS.map((stop) => (
          <Marker
            key={stop.id}
            position={[stop.lat, stop.lng]}
            icon={createStopIcon(stop, stop.id === origin)}
            eventHandlers={{
              click: () => setOrigin(stop.id),
            }}
          >
            <Tooltip direction="top" offset={[0, -10]} opacity={0.95}>
              <span className="font-semibold">{stop.id}:</span> {stop.name}
            </Tooltip>
          </Marker>
        ))}

        {/* หมุดรถราง T1-T4 */}
        {TRAMS.map((tram) => (
          <Marker
            key={tram.id}
            position={[tram.lat, tram.lng]}
            icon={createTramIcon(tram)}
          >
            <Popup>
              <div className="p-1 min-w-[140px]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-base" style={{ color: tram.color }}>
                    {tram.id}
                  </span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                      tram.status === 'ว่าง'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {tram.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{tram.direction}</p>
                <p className="text-xs text-slate-500 mt-0.5">คนขับ: {tram.driver}</p>
                <div className="mt-2 pt-1.5 border-t border-slate-100 flex justify-between text-xs font-medium">
                  <span>ผู้โดยสาร:</span>
                  <span>
                    {tram.seatsUsed}/{tram.seatsTotal}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Top Left Search Bar & Filter */}
      <div className="fixed top-4 left-4 z-[1000] flex flex-col gap-2 w-[310px] max-w-[calc(100vw-2rem)]">
        <div className="bg-white rounded-full shadow-md border border-slate-200/80 px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-slate-600">
            <MapPin className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="NPRU Smart Tram · ค้นหาจุดจอด"
              className="text-sm outline-none bg-transparent w-48 placeholder:text-slate-400"
            />
          </div>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100"
          >
            <ChevronLeft
              className={`w-4 h-4 transition-transform ${!isSidebarOpen ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Badge รถทั้งหมด */}
        <div className="flex items-center gap-2">
          <button className="bg-white/95 backdrop-blur shadow-sm border border-slate-200 px-3 py-1 rounded-full text-xs font-medium text-slate-700 flex items-center gap-1.5 hover:bg-slate-50">
            <Bus className="w-3.5 h-3.5 text-blue-600" />
            รถทั้งหมด (4)
          </button>
        </div>
      </div>

      {/* Top Right Floating Controls */}
      <div className="fixed top-4 right-4 z-[1000] flex items-center gap-2">
        <button className="bg-white shadow-md border border-slate-200/80 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 flex items-center gap-1.5 hover:bg-slate-50">
          <MapIcon className="w-3.5 h-3.5 text-slate-500" />
          แผนที่ถนน
        </button>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`shadow-md border px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 transition ${
            soundEnabled
              ? 'bg-sky-50 border-sky-200 text-sky-700'
              : 'bg-white border-slate-200 text-slate-500'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5" />
          )}
          {soundEnabled ? 'เสียงเปิด' : 'ปิดเสียง'}
        </button>

        <button className="bg-white shadow-md border border-slate-200/80 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 flex items-center gap-1.5 hover:bg-slate-50">
          โหมด: ผู้โดยสาร
          <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
        </button>
      </div>

      {/* Left Sidebar Panel */}
      {isSidebarOpen && (
        <aside className="fixed top-[104px] left-4 bottom-4 z-[1000] w-[310px] max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-xl border border-slate-200/80 flex flex-col overflow-hidden">
          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-slate-100 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('call')}
              className={`py-3 text-center transition border-b-2 ${
                activeTab === 'call'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              เรียกรถราง
            </button>
            <button
              onClick={() => setActiveTab('running')}
              className={`py-3 text-center transition border-b-2 ${
                activeTab === 'running'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              รถวิ่งอยู่ (4)
            </button>
            <button
              onClick={() => setActiveTab('stops')}
              className={`py-3 text-center transition border-b-2 ${
                activeTab === 'stops'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              จุดจอด (16)
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {activeTab === 'call' && (
              <>
                {/* Origin / Destination Selector */}
                <div className="space-y-3">
                  {/* จุดขึ้น */}
                  <div className="flex items-start gap-3">
                    <div className="mt-1.5 flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full border-2 border-blue-600 bg-white" />
                      <div className="w-0.5 h-8 bg-slate-200 my-1" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> จุดขึ้น (แตะเลือกได้)
                        </span>
                        <span className="text-amber-600 font-medium">
                          {gpsEnabled ? 'เปิด GPS แล้ว' : 'ไม่อนุญาต GPS'}
                        </span>
                      </div>
                      <div className="relative">
                        <select
                          value={origin}
                          onChange={(e) => setOrigin(e.target.value)}
                          className="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 outline-none cursor-pointer pr-8"
                        >
                          {STOPS.map((stop) => (
                            <option key={stop.id} value={stop.id}>
                              {stop.id}  {stop.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* จุดหมายปลายทาง */}
                  <div className="flex items-start gap-3">
                    <div className="mt-2">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                    </div>
                    <div className="flex-1">
                      <div className="relative">
                        <select
                          value={destination}
                          onChange={(e) => setDestination(e.target.value)}
                          className="w-full appearance-none bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-600 outline-none cursor-pointer pr-8"
                        >
                          <option value="">เลือกจุดหมายปลายทาง (แตะป้ายบนแผนที่หรือกดเลือก)</option>
                          {STOPS.map((stop) => (
                            <option key={stop.id} value={stop.id}>
                              {stop.id}  {stop.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-2 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Closest Tram Highlight */}
                <div className="bg-emerald-50/70 border border-emerald-100 rounded-xl px-3 py-2 flex items-center justify-between text-xs">
                  <span className="text-slate-600">
                    รถใกล้ป้าย <strong className="text-slate-800">{origin}</strong> ที่สุด
                  </span>
                  <span className="flex items-center gap-1.5 font-bold text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    T3 · ~1 นาที
                  </span>
                </div>

                {/* GPS Notice Bar */}
                <div className="bg-amber-50 border border-amber-200/70 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-amber-800 truncate">
                    ยังไม่อนุญาต GPS - เลือกป้ายเองและเรียกรถได้ทั...
                  </span>
                  <button
                    onClick={() => setGpsEnabled(true)}
                    className="bg-white border border-amber-200 text-amber-700 text-[10px] font-semibold px-2.5 py-1 rounded-full shrink-0 hover:bg-amber-100/50"
                  >
                    เปิด GPS
                  </button>
                </div>

                {/* Primary CTA Button */}
                <button
                  onClick={handleCallTram}
                  className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition active:scale-[0.98] ${
                    requested
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                      : 'bg-yellow-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {requested ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      ส่งคำขอเรียกรถที่ {origin} แล้ว!
                    </>
                  ) : (
                    <>
                      <Bus className="w-4 h-4" />
                      เรียกรถรางที่ {origin}
                    </>
                  )}
                </button>

                {/* Fleet Overview Header */}
                <div className="pt-2">
                  <h3 className="text-xs font-semibold text-slate-500 mb-3">
                    ภาพรวมสายหลัก (วน 1 รอบ ~12 น.)
                  </h3>

                  {/* Tram List */}
                  <div className="space-y-3">
                    {TRAMS.map((tram) => {
                      const pct = Math.round((tram.seatsUsed / tram.seatsTotal) * 100);
                      const isFull = tram.status === 'เต็ม';

                      return (
                        <div
                          key={tram.id}
                          onClick={() => {
                            if (mapInstance) {
                              mapInstance.flyTo([tram.lat, tram.lng], 17, { duration: 0.8 });
                            }
                          }}
                          className="bg-white border border-slate-100 hover:border-blue-200 rounded-xl p-3 shadow-sm hover:shadow transition cursor-pointer"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2.5">
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm"
                                style={{ backgroundColor: tram.color }}
                              >
                                <Bus className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-sm text-slate-800">
                                    {tram.id}
                                  </span>
                                  <span className="text-[11px] text-slate-500">
                                    {tram.direction}
                                  </span>
                                </div>
                                <p className="text-[11px] text-slate-400">{tram.driver}</p>
                              </div>
                            </div>

                            {/* Status Badge */}
                            <span
                              className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                                isFull
                                  ? 'bg-rose-50 text-rose-600 border-rose-200'
                                  : 'bg-emerald-50 text-emerald-600 border-emerald-200'
                              }`}
                            >
                              {isFull ? (
                                <AlertCircle className="w-3 h-3" />
                              ) : (
                                <CheckCircle2 className="w-3 h-3" />
                              )}
                              {tram.status}
                            </span>
                          </div>

                          {/* Capacity Progress & ETA */}
                          <div className="mt-3 flex items-center justify-between gap-3">
                            <div className="flex-1 flex items-center gap-2">
                              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${pct}%`,
                                    backgroundColor: isFull ? '#ef4444' : tram.color,
                                  }}
                                />
                              </div>
                              <span
                                className={`text-[11px] font-semibold flex items-center gap-1 shrink-0 ${
                                  isFull ? 'text-rose-600' : 'text-slate-600'
                                }`}
                              >
                                <Users className="w-3 h-3 text-slate-400" />
                                {tram.seatsUsed}/{tram.seatsTotal}
                                <span className="text-slate-400 font-normal">
                                  {isFull ? 'เต็ม' : `ว่าง ${tram.seatsTotal - tram.seatsUsed}`}
                                </span>
                              </span>
                            </div>

                            <span className="text-[11px] font-semibold text-blue-600 shrink-0">
                              {origin} · {tram.etaP4}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'running' && (
              <div className="space-y-3">
                {TRAMS.map((tram) => (
                  <div
                    key={tram.id}
                    className="p-3 rounded-xl border border-slate-100 bg-slate-50/70 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-xs"
                        style={{ backgroundColor: tram.color }}
                      >
                        {tram.id}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-800">{tram.direction}</p>
                        <p className="text-[11px] text-slate-500">คนขับ: {tram.driver}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => mapInstance?.flyTo([tram.lat, tram.lng], 17)}
                      className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg"
                    >
                      <Navigation className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'stops' && (
              <div className="space-y-1.5">
                {STOPS.map((stop) => (
                  <button
                    key={stop.id}
                    onClick={() => {
                      setOrigin(stop.id);
                      mapInstance?.flyTo([stop.lat, stop.lng], 17);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between text-xs transition ${
                      origin === stop.id
                        ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200'
                        : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-bold text-[10px]">
                        {stop.id}
                      </span>
                      {stop.name}
                    </span>
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>
      )}

      {/* Bottom Right Map Controls */}
      <div className="fixed bottom-6 right-4 z-[1000] flex flex-col gap-2">
        <button
          onClick={() => mapInstance?.flyTo([13.8378, 100.0308], 16)}
          title="ตำแหน่งกึ่งกลางแผนที่"
          className="w-9 h-9 bg-white rounded-xl shadow-md border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50"
        >
          <Crosshair className="w-4 h-4" />
        </button>

        <div className="flex flex-col bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
          <button
            onClick={() => mapInstance?.zoomIn()}
            className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-50 border-b border-slate-100"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            onClick={() => mapInstance?.zoomOut()}
            className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-50"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}