import React, { useState, useEffect } from 'react';
import { 
  Copy, 
  Check, 
  Sparkles, 
  Wand2, 
  AlignLeft, 
  Settings2, 
  Building2, 
  LayoutList,
  CheckCircle,
  Briefcase,
  Coins,
  FileText,
  Lock,
  Key
} from 'lucide-react';

export default function App() {
  // --- KONFIGURASI KEAMANAN ---
  const CORRECT_PASSWORD = "nindya2026"; // Silakan ubah password di sini
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);

  // --- STATE UTAMA ---
  const [namaProyek, setNamaProyek] = useState('PROYEK PEMBANGUNAN GEDUNG KANTOR X');
  const [jenisProyek, setJenisProyek] = useState('PROYEK BANGUNAN/GEDUNG');
  const [nomorWOSuffix, setNomorWOSuffix] = useState('54');
  const [divisi, setDivisi] = useState('Divisi Infrastruktur 1');
  const [sumberDana, setSumberDana] = useState('APBN');
  const [fungsi, setFungsi] = useState('Membuat COA');
  const [instruksiKhusus, setInstruksiKhusus] = useState('');
  const [format, setFormat] = useState('Tabel Jurnal Akuntansi (Debit/Kredit)');
  
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // --- DATA REFERENSI ---
  const kodeDivisi = {
    'Divisi Infrastruktur 1': '100',
    'Divisi Infrastruktur 2': '200',
    'Divisi Gedung': '300',
    'Divisi EPC': '500',
    'Divisi Properti': '600'
  };

  const daftarDivisi = Object.keys(kodeDivisi);
  const daftarSumberDana = ['APBN', 'APBD', 'BUMN / Internal', 'Swasta', 'Loan', 'KPBU'];
  
  const daftarJenisProyek = [
    'PROYEK PENGAIRAN',
    'PROYEK JALAN/JEMBATAN',
    'PROYEK BANGUNAN/GEDUNG',
    'PROYEK DERMAGA/BANDARA/PELABUHAN',
    'PROYEK PROPERTI/REALTY',
    'PROYEK EPC'
  ];
  
  const daftarFungsi = ['Membuat COA', 'Membuku Klad KAS', 'Membuku Klad Bank', 'Membuku PMB', 'Membuku MPK', 'LAINNYA'];

  const masterCOA = `110.[DIV].[WO]0    KAS PROYEK / KAS KECIL [NAMA PROYEK]
111.[DIV].[WO]0    BANK BNI [NAMA PROYEK] ACC NO. [NOMOR REKENING]
121.[DIV].[WO]0    PIUTANG RETENSI [NAMA PROYEK]
138.[DIV].[WO2][YY]    UANG MUKA / PIUTANG [NAMA PROYEK] (YY=Inisial)
150.[DIV].[WO]0    TAGIHAN BRUTO ([JENIS PROYEK]) [NAMA PROYEK]
160.[DIV].[WO]8    PPH FINAL [NAMA PROYEK]
200.[DIV].[WO2][YY]    HUTANG BAHAN [NAMA PROYEK] (YY=Inisial)
201.[DIV].[WO2][YY]    HUTANG UPAH [NAMA PROYEK] (YY=Inisial)
20A.[DIV].[WO2][YY]    HUTANG PPN MASUKAN [NAMA PROYEK] (YY=Inisial)
230.[DIV].[WO2]00    UTANG BRUTO BAHAN [NAMA PROYEK]
230.[DIV].[WO2]01    UTANG BRUTO UPAH [NAMA PROYEK]
230.[DIV].[WO2]03    UTANG BRUTO SUBKONTRAKTOR [NAMA PROYEK]
230.[DIV].[WO2]05    UT BRUTO OVHD [NAMA PROYEK]
230.[DIV].[WO2]08    UTANG BRUTO PPH FINAL [NAMA PROYEK]
241.[DIV].[WO2][YY]    HUTANG RETENSI [NAMA PROYEK] (YY=Inisial)
260.[DIV].[WO2]00    POS SILANG KAS-BANK [NAMA PROYEK]
273.[DIV].[WO2]01    DROPING TUNAI PROYEK [NAMA PROYEK]
400.[DIV].[WO]B    PENDAPATAN USAHA KONTRAK INDUK [NAMA PROYEK]
500.[DIV].[WO]0    BIAYA BAHAN [NAMA PROYEK]
501.[DIV].[WO]1    BIAYA UPAH BORONGAN [NAMA PROYEK]
505.[DIV].[WO]2    BIAYA KONSUMSI [NAMA PROYEK]
505.[DIV].[WO]3    BIAYA OPERASIONAL KENDARAAN [NAMA PROYEK]
505.[DIV].[WO]5    BIAYA PERLENGKAPAN KANTOR/MESS [NAMA PROYEK]
508.[DIV].[WO]0    BIAYA PPH FINAL [NAMA PROYEK]`;

  const getFirstDigitPrefix = () => {
    if (jenisProyek === 'PROYEK PENGAIRAN') return '1';
    if (jenisProyek === 'PROYEK JALAN/JEMBATAN') return '2';
    if (jenisProyek === 'PROYEK BANGUNAN/GEDUNG') return '3';
    if (jenisProyek === 'PROYEK DERMAGA/BANDARA/PELABUHAN') return '4';
    if (jenisProyek === 'PROYEK PROPERTI/REALTY') return '5';
    if (jenisProyek === 'PROYEK EPC') return '6';
    return '0';
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === CORRECT_PASSWORD) {
      setIsLoggedIn(true);
      setLoginError(false);
    } else {
      setLoginError(true);
      setPasswordInput('');
    }
  };

  // --- LOGIKA OTOMATISASI ---
  useEffect(() => {
    let instruksi = '';
    switch (fungsi) {
      case 'Membuat COA':
        instruksi = `Tampilkan daftar Chart of Account (COA) yang sudah dirakit di bawah ke dalam tabel sederhana untuk keperluan copy-paste ke SI Akuntansi.`;
        break;
      case 'Membuku Klad KAS':
      case 'Membuku Klad Bank':
        const kodeBukti = fungsi === 'Membuku Klad KAS' ? 'K' : 'B';
        instruksi = `Setiap kali saya memberikan data transaksi, buatkan Jurnal Akuntansi dengan format:
1. Tanggal, Nomor Bukti, dan Keterangan ditampilkan DI LUAR TABEL.
2. Nomor Bukti format: [NomorUrut]/${kodeBukti}[WO2]/MM/YY.
3. Keterangan format: [Pihak Terkait] - [Keterangan] (Sertakan No. PO/Inv).
4. Tabel Jurnal di bawahnya hanya kolom: Kode Akun, Nama Akun, Debit, Kredit.
5. Aturan: "Direksi Keet" masuk kode 505. Gunakan akun 260 untuk mutasi Kas-Bank dan 273 untuk Droping Divisi. Multi-item dalam 1 nomor urut digabung dalam 1 tabel jurnal.`;
        break;
      default:
        instruksi = `Buatkan jurnal akuntansi standar (Debit/Kredit) berdasarkan data yang saya berikan nanti.`;
    }
    setInstruksiKhusus(instruksi);
  }, [fungsi]);

  useEffect(() => {
    if (isLoggedIn) generatePrompt();
  }, [namaProyek, jenisProyek, nomorWOSuffix, divisi, sumberDana, fungsi, instruksiKhusus, format, isLoggedIn]);

  const generatePrompt = () => {
    const div = kodeDivisi[divisi];
    const prefix = getFirstDigitPrefix();
    const suffix = nomorWOSuffix.padStart(2, '0');
    const wo = prefix + suffix;
    const wo2 = suffix;
    const pName = namaProyek.toUpperCase();

    const processedCOA = masterCOA
      .replaceAll('[DIV]', div)
      .replaceAll('[WO]', wo)
      .replaceAll('[WO2]', wo2)
      .replaceAll('[JENIS PROYEK]', jenisProyek.toUpperCase())
      .replaceAll('[NAMA PROYEK]', pName);

    const isCOA = fungsi === 'Membuat COA';
    const isKlad = fungsi === 'Membuku Klad KAS' || fungsi === 'Membuku Klad Bank';

    const prompt = `Anda adalah Akuntan Proyek PT Nindya Karya.

PROFIL PROYEK:
- Nama: ${namaProyek}
- Jenis: ${jenisProyek}
- Divisi: ${divisi} (${div})
- Sumber Dana: ${sumberDana}
- Nomor WO: ${div}-${wo}
- Tugas: ${fungsi}

INSTRUKSI UTAMA:
${instruksiKhusus}

${isCOA ? 'FORMAT: HANYA tabel sederhana. Tanpa basa-basi.' : ''}
${isKlad ? 'FORMAT: Header (Tgl, Bukti, Ket) di luar tabel, Rincian di dalam tabel.' : ''}

ATURAN PENOMORAN DINAMIS:
- Jika akun berakhiran [YY], ganti dengan inisial pihak terkait (Contoh: Ahmad Bahrul Munir -> AB).

REFERENSI MASTER COA WAJIB:
--------------------------------------------------
${processedCOA}
--------------------------------------------------

${isCOA ? 'Tampilkan COA sekarang.' : 'Jawab "Saya siap!" and tunggu data transaksi saya.'}`;

    setGeneratedPrompt(prompt);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPrompt);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // --- RENDER LOGIN SCREEN ---
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 font-sans">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 border border-slate-200">
          <div className="flex flex-col items-center mb-8">
            <div className="p-4 bg-blue-600 rounded-3xl mb-4 shadow-xl shadow-blue-200">
              <Lock className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 uppercase tracking-tight">Akun Generator</h1>
            <p className="text-slate-500 text-sm font-medium mt-1">Akses Terbatas Internal Proyek</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                <Key className="h-3 w-3" /> Password Akses
              </label>
              <input 
                type="password"
                className={`w-full p-4 bg-slate-50 border rounded-2xl outline-none transition-all font-medium text-center tracking-[0.5em] ${loginError ? 'border-red-500 bg-red-50 focus:ring-red-200' : 'border-slate-300 focus:ring-2 focus:ring-blue-500'}`}
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                autoFocus
              />
              {loginError && (
                <p className="text-red-500 text-[10px] font-bold mt-2 text-center uppercase tracking-wider italic">
                  Password Salah. Silakan Coba Lagi.
                </p>
              )}
            </div>
            <button 
              type="submit"
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95 uppercase tracking-widest"
            >
              Masuk Sekarang
            </button>
          </form>
          <p className="text-center text-slate-400 text-[10px] mt-8 font-medium italic">
            Finance System
          </p>
        </div>
      </div>
    );
  }

  // --- RENDER MAIN APP ---
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100">
      
      {/* Bagian Header */}
      <header className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-10 px-6 shadow-lg">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
              <Sparkles className="h-8 w-8 text-yellow-300" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight uppercase">Akun Generator</h1>
              <p className="mt-1 text-blue-100 opacity-90 text-sm font-medium italic">Sistem Otomasi Prompt Akuntansi</p>
            </div>
          </div>
          <button 
            onClick={() => setIsLoggedIn(false)}
            className="text-xs font-bold bg-red-500/20 hover:bg-red-500/40 px-4 py-2 rounded-xl transition-all border border-white/10"
          >
            Log Out
          </button>
        </div>
      </header>

      {/* Konten Utama */}
      <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 -mt-6">
        
        {/* Kolom Kiri: Form Input */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-3xl shadow-xl border border-slate-200">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2 text-slate-800 border-b border-slate-100 pb-4">
              <Building2 className="h-5 w-5 text-blue-600" />
              Data Konfigurasi
            </h2>
            
            <div className="space-y-6">
              {/* Baris 1: Nama Proyek */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <FileText className="h-3 w-3" /> Nama Proyek
                </label>
                <input 
                  className="w-full p-4 bg-slate-50 border border-slate-300 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all focus:bg-white font-medium"
                  value={namaProyek}
                  onChange={(e) => setNamaProyek(e.target.value)}
                  placeholder="Masukkan nama proyek lengkap..."
                />
              </div>

              {/* Baris 2: Divisi Kerja */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <LayoutList className="h-3 w-3" /> Divisi Kerja
                </label>
                <select 
                  className="w-full p-4 bg-slate-50 border border-slate-300 rounded-2xl outline-none cursor-pointer focus:ring-2 focus:ring-blue-500 focus:bg-white font-semibold text-slate-700"
                  value={divisi}
                  onChange={(e) => setDivisi(e.target.value)}
                >
                  {daftarDivisi.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>

              {/* Baris 3: Jenis Proyek */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Briefcase className="h-3 w-3" /> Jenis Proyek
                </label>
                <select 
                  className="w-full p-4 bg-slate-50 border border-slate-300 rounded-2xl outline-none cursor-pointer focus:ring-2 focus:ring-blue-500 focus:bg-white font-semibold text-blue-700"
                  value={jenisProyek}
                  onChange={(e) => setJenisProyek(e.target.value)}
                >
                  {daftarJenisProyek.map(j => <option key={j} value={j}>{j}</option>)}
                </select>
              </div>

              {/* Baris 4: Nomor WO */}
              <div>
                <label className="block text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                  Nomor WO (2 Digit Terakhir)
                </label>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-1 font-bold">
                    <span className="text-slate-400 bg-slate-200 px-2 py-1 rounded text-xs">{kodeDivisi[divisi]}-</span>
                    <span className="text-blue-700 bg-blue-100 px-2 py-1 rounded text-xs ring-1 ring-blue-200">{getFirstDigitPrefix()}</span>
                  </div>
                  <input 
                    className="w-full p-4 pl-28 bg-slate-50 border border-slate-300 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white font-mono font-bold text-lg text-blue-800"
                    value={nomorWOSuffix}
                    onChange={(e) => setNomorWOSuffix(e.target.value.replace(/\D/g, '').substring(0, 2))}
                    placeholder="XX"
                    maxLength="2"
                  />
                </div>
                <p className="mt-2 text-[10px] text-slate-400 font-medium italic">
                  * Digit awal ({getFirstDigitPrefix()}) otomatis.
                </p>
              </div>

              {/* Baris 5: Sumber Dana */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Coins className="h-3 w-3" /> Sumber Dana
                </label>
                <select 
                  className="w-full p-4 bg-slate-50 border border-slate-300 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                  value={sumberDana}
                  onChange={(e) => setSumberDana(e.target.value)}
                >
                  {daftarSumberDana.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              {/* Baris 6: Tugas Pembukuan */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Wand2 className="h-3 w-3" /> Tugas Pembukuan
                </label>
                <select 
                  className="w-full p-4 bg-slate-50 border border-slate-300 rounded-2xl outline-none font-bold text-indigo-700 focus:ring-2 focus:ring-blue-500 focus:bg-white shadow-sm"
                  value={fungsi}
                  onChange={(e) => setFungsi(e.target.value)}
                >
                  {daftarFungsi.map(f => <option key={f}>{f}</option>)}
                </select>
              </div>

              {/* Baris 7: Instruksi Spesifik */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <Settings2 className="h-3 w-3" /> Instruksi Tambahan
                </label>
                <textarea 
                  className="w-full h-40 p-4 bg-slate-50 border border-slate-300 rounded-2xl text-sm outline-none resize-none focus:ring-2 focus:ring-blue-500 focus:bg-white leading-relaxed"
                  value={instruksiKhusus}
                  onChange={(e) => setInstruksiKhusus(e.target.value)}
                  placeholder="Catatan khusus untuk AI..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Pratinjau */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="bg-slate-900 rounded-[2.5rem] shadow-2xl flex flex-col h-full overflow-hidden border border-slate-800 sticky top-6 max-h-[calc(100vh-120px)]">
            <div className="p-6 bg-slate-800/80 flex justify-between items-center border-b border-slate-700 backdrop-blur-md">
              <div className="flex items-center gap-2 text-blue-300 font-bold uppercase tracking-widest text-xs">
                <Wand2 className="h-4 w-4" /> Hasil Prompt AI
              </div>
              <button 
                onClick={copyToClipboard}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-bold shadow-lg active:scale-95 ${
                  isCopied ? 'bg-green-600 text-white shadow-green-900/20' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-900/20'
                }`}
              >
                {isCopied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {isCopied ? 'Tersalin!' : 'Salin Prompt'}
              </button>
            </div>
            <div className="p-8 flex-grow overflow-y-auto custom-scrollbar bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-slate-900 via-slate-900 to-slate-950">
              <pre className="whitespace-pre-wrap text-sm text-slate-300 font-mono leading-relaxed selection:bg-blue-500/30">
                {generatedPrompt}
              </pre>
            </div>
            <div className="p-4 bg-slate-800/40 text-[10px] text-slate-500 text-center border-t border-slate-700 italic tracking-wide">
              Salin prompt ini ke Gemini untuk memulai pembukuan otomatis.
            </div>
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-10 py-5 rounded-3xl shadow-2xl border border-slate-700 transition-all duration-300 flex items-center gap-3 z-50 font-bold ${isCopied ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0 pointer-events-none'}`}>
        <CheckCircle className="h-6 w-6 text-green-400" /> 
        Prompt Berhasil Disalin!
      </div>

    </div>
  );
}