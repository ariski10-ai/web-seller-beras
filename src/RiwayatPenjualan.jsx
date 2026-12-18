const rp = (n) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);

export default function RiwayatPenjualan({
  orders,
  filterJalur,
  setFilterJalur,
  cari,
  setCari,
  onUbahStatus,
  onHapusOrder,
}) {
  const getBadgeStyle = (j) => {
    if (j.includes('Pabrik')) return 'bg-blue-50 text-blue-700 border-blue-200';
    if (j.includes('Katering')) return 'bg-purple-50 text-purple-700 border-purple-200';
    if (j.includes('Online')) return 'bg-cyan-50 text-cyan-700 border-cyan-200';
    return 'bg-slate-100 text-slate-700 border-slate-200';
  };

  return (
    <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-100 pb-4 mb-4 gap-3">
        <div>
          <h2 className="font-extrabold text-base text-slate-800">
            📦 Riwayat Distribusi ({orders.length})
          </h2>
          <p className="text-xs text-slate-400">
            Klik tombol status untuk mengubah Tempo menjadi Lunas
          </p>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="🔍 Cari pembeli..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="bg-slate-50 border border-slate-300 px-3 py-1.5 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-emerald-600"
          />
          <select
            value={filterJalur}
            onChange={(e) => setFilterJalur(e.target.value)}
            className="bg-slate-50 border border-slate-300 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none"
          >
            <option value="Semua">Semua Jalur</option>
            <option>Pabrik / Rekan Kerja</option>
            <option>Katering Industri</option>
            <option>Warung / Tetangga</option>
            <option>Online (GoSend/Grab)</option>
          </select>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-xl border border-dashed border-slate-200">
          <p className="text-sm font-semibold text-slate-500">Belum ada transaksi ditemukan</p>
          <p className="text-xs text-slate-400 mt-1">Catat penjualan baru di formulir sebelah kiri</p>
        </div>
      ) : (
        <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex flex-col sm:flex-row justify-between sm:items-center bg-slate-50/70 hover:bg-slate-100/80 border border-slate-200/80 p-3.5 rounded-xl transition gap-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 font-extrabold flex items-center justify-center text-sm shrink-0">
                  {o.pembeli.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-800 text-sm">{o.pembeli}</span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${getBadgeStyle(o.jalur)}`}>
                      {o.jalur}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {o.tgl} • <strong>{o.w} kg</strong> ({(o.w / 25).toFixed(1)} karung)
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2.5 border-t sm:border-t-0 pt-2 sm:pt-0">
                <strong className="text-sm font-extrabold text-slate-900 mr-1">{rp(o.total)}</strong>
                <button
                  onClick={() => onUbahStatus(o.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                    o.status === 'Lunas'
                      ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                      : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                  }`}
                >
                  {o.status === 'Lunas' ? '✓ Lunas' : '⏳ Tempo'}
                </button>
                <button
                  onClick={() => onHapusOrder(o.id, o.w)}
                  title="Hapus transaksi"
                  className="w-7 h-7 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs flex items-center justify-center transition cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}