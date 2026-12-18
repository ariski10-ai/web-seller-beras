const rp = (n) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);

export default function FormOrder({
  pembeli,
  setPembeli,
  jalur,
  setJalur,
  berat,
  setBerat,
  harga,
  setHarga,
  status,
  setStatus,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 space-y-4 h-fit"
    >
      <div className="border-b border-slate-100 pb-3">
        <h2 className="font-extrabold text-base text-slate-800">📝 Catat Penjualan Baru</h2>
        <p className="text-xs text-slate-400">Otomatis memotong stok gudang Bekasi</p>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-600 mb-1">
          Nama Pembeli / Warung / Katering
        </label>
        <input
          type="text"
          required
          placeholder="Contoh: Katering PT / Pak Budi"
          value={pembeli}
          onChange={(e) => setPembeli(e.target.value)}
          className="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-emerald-600"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-600 mb-1">
          Jalur Distribusi Bekasi
        </label>
        <select
          value={jalur}
          onChange={(e) => setJalur(e.target.value)}
          className="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-emerald-600"
        >
          <option>Pabrik / Rekan Kerja</option>
          <option>Katering Industri</option>
          <option>Warung / Tetangga</option>
          <option>Online (GoSend/Grab)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Berat (kg)</label>
          <input
            type="number"
            min="1"
            required
            value={berat}
            onChange={(e) => setBerat(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm font-semibold focus:bg-white focus:outline-none focus:border-emerald-600"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-600 mb-1">Harga / kg (Rp)</label>
          <input
            type="number"
            min="5000"
            step="100"
            required
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm font-semibold focus:bg-white focus:outline-none focus:border-emerald-600"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-600 mb-1">Status Pembayaran</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-full bg-slate-50 border border-slate-300 px-3 py-2 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-emerald-600"
        >
          <option value="Lunas">✅ Lunas (Cash / Transfer)</option>
          <option value="Tempo">⏳ Tempo (Bayar Gajian)</option>
        </select>
      </div>

      <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 flex justify-between items-center">
        <span className="text-xs font-medium text-emerald-800">Total Tagihan:</span>
        <strong className="text-base font-extrabold text-emerald-800">
          {rp(Number(berat) * Number(harga))}
        </strong>
      </div>

      <button
        type="submit"
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl font-bold text-sm shadow-sm transition cursor-pointer"
      >
        Simpan Transaksi
      </button>
    </form>
  );
}