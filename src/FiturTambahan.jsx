import { useState } from 'react';

const rp = (n) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n);

export default function FiturTambahan({ expenses, onAddExpense, onDeleteExpense }) {
  const [tab, setTab] = useState('hpp');

  const [gabah, setGabah] = useState(10000);
  const [rendemen, setRendemen] = useState(58);
  const [hargaGabah, setHargaGabah] = useState(6500);
  const [ongkosGilingKirim, setOngkosGilingKirim] = useState(4500000);
  const [hargaJual, setHargaJual] = useState(13800);

  const [ketBiaya, setKetBiaya] = useState('');
  const [nomBiaya, setNomBiaya] = useState('');

  const berasKg = Math.round(gabah * (rendemen / 100));
  const totalModal = gabah * hargaGabah + Number(ongkosGilingKirim);
  const hppPerKg = berasKg > 0 ? totalModal / berasKg : 0;
  const profitProyeksi = berasKg * hargaJual - totalModal;

  const submitBiaya = (e) => {
    e.preventDefault();
    if (!ketBiaya || Number(nomBiaya) <= 0) return;
    onAddExpense(ketBiaya, Number(nomBiaya));
    setKetBiaya('');
    setNomBiaya('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden mb-6">
      {/* Tab Navigation */}
      <div className="flex bg-slate-50 border-b border-slate-200/80 p-2 gap-2">
        <button
          type="button"
          onClick={() => setTab('hpp')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            tab === 'hpp'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-200/60'
          }`}
        >
          🌾 Kalkulator HPP Panen (10 Ton)
        </button>
        <button
          type="button"
          onClick={() => setTab('biaya')}
          className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            tab === 'biaya'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-200/60'
          }`}
        >
          💸 Biaya Operasional ({expenses.length})
        </button>
      </div>

      <div className="p-5">
        {tab === 'hpp' ? (
          <div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-5 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                <label className="block font-semibold text-slate-500 mb-1">Gabah Panen (kg)</label>
                <input type="number" value={gabah} onChange={(e) => setGabah(Number(e.target.value))} className="w-full bg-white border border-slate-300 px-2.5 py-1.5 rounded-lg font-semibold text-slate-800 focus:outline-none focus:border-emerald-600" />
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                <label className="block font-semibold text-slate-500 mb-1">Rendemen (%)</label>
                <input type="number" value={rendemen} onChange={(e) => setRendemen(Number(e.target.value))} className="w-full bg-white border border-slate-300 px-2.5 py-1.5 rounded-lg font-semibold text-slate-800 focus:outline-none focus:border-emerald-600" />
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                <label className="block font-semibold text-slate-500 mb-1">Harga Gabah/kg</label>
                <input type="number" step="100" value={hargaGabah} onChange={(e) => setHargaGabah(Number(e.target.value))} className="w-full bg-white border border-slate-300 px-2.5 py-1.5 rounded-lg font-semibold text-slate-800 focus:outline-none focus:border-emerald-600" />
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                <label className="block font-semibold text-slate-500 mb-1">Giling + Kirim (Rp)</label>
                <input type="number" step="100000" value={ongkosGilingKirim} onChange={(e) => setOngkosGilingKirim(Number(e.target.value))} className="w-full bg-white border border-slate-300 px-2.5 py-1.5 rounded-lg font-semibold text-slate-800 focus:outline-none focus:border-emerald-600" />
              </div>
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200/70">
                <label className="block font-semibold text-slate-500 mb-1">Harga Jual/kg</label>
                <input type="number" step="100" value={hargaJual} onChange={(e) => setHargaJual(Number(e.target.value))} className="w-full bg-white border border-slate-300 px-2.5 py-1.5 rounded-lg font-semibold text-slate-800 focus:outline-none focus:border-emerald-600" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl border border-emerald-200/80">
              <div>
                <span className="text-xs font-medium text-emerald-700 block">Output Beras Siap Jual</span>
                <strong className="text-lg font-extrabold text-slate-900">{berasKg.toLocaleString('id-ID')} kg</strong>
                <span className="text-xs text-slate-500 block">Setara {(berasKg / 25).toFixed(0)} karung (25 kg)</span>
              </div>
              <div className="sm:border-x sm:border-emerald-200/80 sm:px-4">
                <span className="text-xs font-medium text-emerald-700 block">Modal HPP per Kg Beras</span>
                <strong className="text-lg font-extrabold text-emerald-900">{rp(hppPerKg)} / kg</strong>
                <span className="text-xs text-slate-500 block">Margin: {rp(hargaJual - hppPerKg)} / kg</span>
              </div>
              <div>
                <span className="text-xs font-medium text-emerald-700 block">Proyeksi Profit Bersih Panen</span>
                <strong className={`text-xl font-extrabold ${profitProyeksi >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                  {rp(profitProyeksi)}
                </strong>
                <span className="text-xs text-emerald-600 block">Estimasi bersih per musim</span>
              </div>
            </div>
          </div>
        ) : (
          <div>
            <form onSubmit={submitBiaya} className="flex flex-col sm:flex-row gap-2.5 mb-4">
              <input
                type="text"
                required
                placeholder="Keterangan biaya (Misal: Karung 25kg / Ongkos L300 Karawang-Bekasi)"
                value={ketBiaya}
                onChange={(e) => setKetBiaya(e.target.value)}
                className="flex-1 bg-slate-50 border border-slate-300 px-3.5 py-2 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-rose-500"
              />
              <input
                type="number"
                required
                min="1000"
                step="1000"
                placeholder="Nominal (Rp)"
                value={nomBiaya}
                onChange={(e) => setNomBiaya(e.target.value)}
                className="w-full sm:w-48 bg-slate-50 border border-slate-300 px-3.5 py-2 rounded-xl text-sm focus:bg-white focus:outline-none focus:border-rose-500"
              />
              <button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white px-5 py-2 rounded-xl text-sm font-bold shadow-sm transition cursor-pointer">
                + Catat Biaya
              </button>
            </form>

            {expenses.length === 0 ? (
              <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
                Belum ada catatan pengeluaran operasional.
              </div>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {expenses.map((ex) => (
                  <div key={ex.id} className="flex justify-between items-center bg-slate-50 hover:bg-slate-100/80 px-3.5 py-2.5 rounded-xl text-xs border border-slate-200/70 transition">
                    <div>
                      <span className="font-bold text-slate-800">{ex.ket}</span>
                      <span className="text-slate-400 ml-2">• {ex.tgl}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                        - {rp(ex.nominal)}
                      </span>
                      <button onClick={() => onDeleteExpense(ex.id)} className="text-slate-400 hover:text-rose-600 font-bold text-sm cursor-pointer">
                        ×
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}