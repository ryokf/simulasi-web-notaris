import React, { useState, useEffect } from 'react';

export default function SimulasiWebKementrian() {
  // === STATE NAVIGASI ===
  // 'HOME' = Halaman Awal pencarian ID, 'FORM' = Halaman Pengisian, 'ERROR_500' = Simulasi Crash
  const [halaman, setHalaman] = useState('HOME'); 
  const [idBerkasMasuk, setIdBerkasMasuk] = useState('');
  const [idBerkasAktif, setIdBerkasAktif] = useState('');

  // === STATE KONTROL SKENARIO ===
  const [skenario, setSkenario] = useState('SUCCESS');

  // === STATE SECTION PENJUAL ===
  const [nikPenjual, setNikPenjual] = useState('');
  const [namaPenjual, setNamaPenjual] = useState('');
  const [statusPenjual, setStatusPenjual] = useState('IDLE'); // IDLE, LOADING, SUCCESS, ERROR

  // === STATE SECTION PEMBELI ===
  const [nikPembeli, setNikPembeli] = useState('');
  const [namaPembeli, setNamaPembeli] = useState('');
  const [statusPembeli, setStatusPembeli] = useState('IDLE'); // IDLE, LOADING, SUCCESS, ERROR

  // Meniru perilaku web asli: jika di-refresh oleh browser, state React akan keriset dan kembali ke 'HOME'.
  
  const handleBukaBerkas = (e) => {
    e.preventDefault();
    if (idBerkasMasuk.trim() === '') return;
    setIdBerkasAktif(idBerkasMasuk);
    setHalaman('FORM');
  };

  const handleSimpanSection = (section) => {
    if (section === 'PENJUAL') setStatusPenjual('LOADING');
    if (section === 'PEMBELI') setStatusPembeli('LOADING');

    setTimeout(() => {
      if (skenario === 'SERVER_CRASH') {
        setHalaman('ERROR_500'); // Langsung ubah seluruh layar jadi error
        return;
      }

      if (skenario === 'SUCCESS') {
        if (section === 'PENJUAL') setStatusPenjual('SUCCESS');
        if (section === 'PEMBELI') setStatusPembeli('SUCCESS');
      } else if (skenario === 'SILENT_FAILURE') {
        if (section === 'PENJUAL') setStatusPenjual('IDLE');
        if (section === 'PEMBELI') setStatusPembeli('IDLE');
      } else if (skenario === 'ALERT_ERROR') {
        if (section === 'PENJUAL') setStatusPenjual('ERROR');
        if (section === 'PEMBELI') setStatusPembeli('ERROR');
      }
    }, 2000);
  };

  // Tampilan Halaman Crash 500
  if (halaman === 'ERROR_500') {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'Arial' }}>
        <h1 style={{ color: '#d32f2f' }}>500 Internal Server Error</h1>
        <p>Koneksi ke database terputus. Silakan refresh halaman (F5).</p>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      
      {/* PANEL KONTROL SIMULASI */}
      <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '8px', marginBottom: '30px', border: '2px dashed #ccc' }}>
        <h3>🛠️ Control Panel Simulasi Server</h3>
        <select 
          value={skenario} 
          onChange={(e) => setSkenario(e.target.value)}
          style={{ padding: '8px', width: '100%', fontSize: '16px' }}
        >
          <option value="SUCCESS">✅ Normal (Berhasil Simpan)</option>
          <option value="SILENT_FAILURE">👻 Silent Failure (Loading beres, tidak ada tanda sukses)</option>
          <option value="ALERT_ERROR">❌ Alert Error (Muncul pesan gagal)</option>
          <option value="SERVER_CRASH">🔥 Server Crash (Layar putih / Error 500)</option>
        </select>
      </div>

      <div style={{ borderBottom: '2px solid #0056b3', paddingBottom: '10px', marginBottom: '20px' }}>
        <h2 style={{ color: '#0056b3', margin: 0 }}>Portal Pertanahan Nasional</h2>
      </div>

      {/* RENDER HALAMAN AWAL (PENCARIAN ID) */}
      {halaman === 'HOME' && (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px', background: '#fafafa' }}>
          <h3>Pencarian Dokumen</h3>
          <p>Masukkan ID Berkas/Nomor Pendaftaran untuk melanjutkan input data.</p>
          <form onSubmit={handleBukaBerkas} style={{ display: 'flex', gap: '10px' }}>
            <input 
              id="input_berkas_id"
              type="text" 
              value={idBerkasMasuk}
              onChange={(e) => setIdBerkasMasuk(e.target.value)}
              placeholder="Contoh: BKS-2026-001"
              style={{ flex: 1, padding: '10px', fontSize: '16px' }}
            />
            <button id="btn_buka_berkas" type="submit" style={{ padding: '10px 20px', background: '#0056b3', color: 'white', border: 'none', cursor: 'pointer' }}>
              Buka Formulir
            </button>
          </form>
        </div>
      )}

      {/* RENDER HALAMAN FORMULIR (MULTIPLE SECTION) */}
      {halaman === 'FORM' && (
        <div>
          <div style={{ background: '#e3f2fd', padding: '10px 15px', borderRadius: '4px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
            <strong>ID Berkas Aktif: {idBerkasAktif}</strong>
            <button onClick={() => setHalaman('HOME')} style={{ cursor: 'pointer', background: 'transparent', border: '1px solid #0056b3', color: '#0056b3', padding: '2px 8px' }}>
              &larr; Kembali
            </button>
          </div>

          {/* === SECTION PENJUAL === */}
          <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px', marginBottom: '20px' }}>
            <h3 style={{ marginTop: 0 }}>1. Data Penjual</h3>
            {statusPenjual === 'ERROR' && <div id="alert_error_penjual" style={{ background: '#ffebee', color: '#c62828', padding: '10px', marginBottom: '10px' }}>Gagal menyimpan data penjual!</div>}
            
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', fontWeight: 'bold' }}>NIK Penjual</label>
              <input id="input_nik_penjual" type="text" value={nikPenjual} onChange={(e) => setNikPenjual(e.target.value)} style={{ width: '100%', padding: '8px' }} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', fontWeight: 'bold' }}>Nama Penjual</label>
              <input id="input_nama_penjual" type="text" value={namaPenjual} onChange={(e) => setNamaPenjual(e.target.value)} style={{ width: '100%', padding: '8px' }} />
            </div>
            
            <button id="btn_simpan_penjual" onClick={(e) => { e.preventDefault(); handleSimpanSection('PENJUAL'); }} disabled={statusPenjual === 'LOADING' || statusPenjual === 'SUCCESS'} style={{ padding: '8px 15px', background: statusPenjual === 'SUCCESS' ? '#ccc' : '#1976d2', color: '#fff', border: 'none', cursor: 'pointer' }}>
              {statusPenjual === 'LOADING' ? 'Menyimpan...' : 'Simpan Penjual'}
            </button>
            {statusPenjual === 'SUCCESS' && <span id="tanda_sukses_penjual" style={{ marginLeft: '10px', color: '#2e7d32', fontWeight: 'bold' }}>✓ Tersimpan</span>}
          </div>

          {/* === SECTION PEMBELI === */}
          <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
            <h3 style={{ marginTop: 0 }}>2. Data Pembeli</h3>
            {statusPembeli === 'ERROR' && <div id="alert_error_pembeli" style={{ background: '#ffebee', color: '#c62828', padding: '10px', marginBottom: '10px' }}>Gagal menyimpan data pembeli!</div>}
            
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', fontWeight: 'bold' }}>NIK Pembeli</label>
              <input id="input_nik_pembeli" type="text" value={nikPembeli} onChange={(e) => setNikPembeli(e.target.value)} style={{ width: '100%', padding: '8px' }} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label style={{ display: 'block', fontWeight: 'bold' }}>Nama Pembeli</label>
              <input id="input_nama_pembeli" type="text" value={namaPembeli} onChange={(e) => setNamaPembeli(e.target.value)} style={{ width: '100%', padding: '8px' }} />
            </div>
            
            <button id="btn_simpan_pembeli" onClick={(e) => { e.preventDefault(); handleSimpanSection('PEMBELI'); }} disabled={statusPembeli === 'LOADING' || statusPembeli === 'SUCCESS'} style={{ padding: '8px 15px', background: statusPembeli === 'SUCCESS' ? '#ccc' : '#1976d2', color: '#fff', border: 'none', cursor: 'pointer' }}>
              {statusPembeli === 'LOADING' ? 'Menyimpan...' : 'Simpan Pembeli'}
            </button>
            {statusPembeli === 'SUCCESS' && <span id="tanda_sukses_pembeli" style={{ marginLeft: '10px', color: '#2e7d32', fontWeight: 'bold' }}>✓ Tersimpan</span>}
          </div>

        </div>
      )}
    </div>
  );
}