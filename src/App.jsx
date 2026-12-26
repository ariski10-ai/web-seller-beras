import { useState, useEffect, useRef } from 'react';
import FiturTambahan from './FiturTambahan';
import FormOrder from './FormOrder';
import RiwayatPenjualan from './RiwayatPenjualan';
import './App.css';
import { auth, provider, db } from './firebase';
import { signInWithPopup, onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
export default function App() {
  const [stok, setStok] = useState(() => Number(localStorage.getItem('beras_stok')) || 5800);
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('beras_orders')) || []);
  const [expenses, setExpenses] = useState(() => JSON.parse(localStorage.getItem('beras_expenses')) || []);

  const [pembeli, setPembeli] = useState('');
  const [jalur, setJalur] = useState('Pabrik / Rekan Kerja');
  const [berat, setBerat] = useState(0);
  const [harga, setHarga] = useState(0);
  const [status, setStatus] = useState('Lunas');
  const [filterJalur, setFilterJalur] = useState('Semua');
  const [cari, setCari] = useState('');

  useEffect(() => {
    localStorage.setItem('beras_stok', stok);
    localStorage.setItem('beras_orders', JSON.stringify(orders));
    localStorage.setItem('beras_expenses', JSON.stringify(expenses));
  }, [stok, orders, expenses]);
const [user, setUser] = useState(null);
const [cloudLoaded, setCloudLoaded] = useState(false);
const lastSyncedRef = useRef('');
useEffect(() => onAuthStateChanged(auth, setUser), []);
useEffect(() => {
  if (!user) return;
  const ref = doc(db, 'shared', 'beras-arinda');
  const unsub = onSnapshot(ref, (snap) => {
    if (snap.exists() && snap.data().stok !== undefined) {
      const data = {
        stok: snap.data().stok,
        orders: snap.data().orders || [],
        expenses: snap.data().expenses || [],
      };
      lastSyncedRef.current = JSON.stringify(data);
      setStok(data.stok);
      setOrders(data.orders);
      setExpenses(data.expenses);
    }
    setCloudLoaded(true);
  });
  return unsub;
}, [user]);
useEffect(() => {
  if (!user || !cloudLoaded) return;
  const data = { stok, orders, expenses };
  const key = JSON.stringify(data);
  if (key === lastSyncedRef.current) return;
  lastSyncedRef.current = key;
  setDoc(doc(db, 'shared', 'beras-arinda'), { ...data, updatedAt: Date.now() });
  setDoc(doc(db, 'shared', 'beras-arinda-stok'), { stok, updatedAt: Date.now() });
}, [stok, orders, expenses, user, cloudLoaded]);
  const rp = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

  const tambahOrder = (e) => {
    e.preventDefault();
    const w = Number(berat);
    const p = Number(harga);
    if (w <= 0 || w > stok) return alert('Stok gudang Bekasi tidak cukup!');
    setOrders([{ id: Date.now(), tgl: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }), pembeli, jalur, w, total: w * p, status }, ...orders]);
    setStok(stok - w);
    setPembeli('');
  };

  const ubahStatus = (id) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status: o.status === 'Lunas' ? 'Tempo' : 'Lunas' } : o)));
  };

  const hapusOrder = (id, w) => {
    if (!confirm('Hapus transaksi dan kembalikan stok?')) return;
    setOrders(orders.filter((o) => o.id !== id));
    setStok(stok + w);
  };

  const tambahStok = () => {
    const t = Number(prompt('Tambah stok beras dari Karawang (kg):', '5800'));
    if (t > 0) setStok(stok + t);
  };
 const resetStok = () => {
  if (confirm('Reset stok jadi 0 kg?')) setStok(0);
  };
  const tambahBiaya = (ket, nominal) => {
    setExpenses([{ id: Date.now(), tgl: new Date().toLocaleDateString('id-ID'), ket, nominal }, ...expenses]);
  };

  const hapusBiaya = (id) => {
    setExpenses(expenses.filter((ex) => ex.id !== id));
  };

  const exportCSV = () => {
    if (orders.length === 0) return alert('Belum ada data untuk di-export.');
    const headers = ['Tanggal', 'Pembeli', 'Jalur', 'Berat(kg)', 'Total(IDR)', 'Status'];
    const rows = orders.map((o) => [`"${o.tgl}"`, `"${o.pembeli}"`, `"${o.jalur}"`, o.w, o.total, `"${o.status}"`].join(','));
    const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Laporan_Beras_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const terjual = orders.reduce((s, o) => s + o.w, 0);
  const lunas = orders.filter((o) => o.status === 'Lunas').reduce((s, o) => s + o.total, 0);
  const piutang = orders.filter((o) => o.status !== 'Lunas').reduce((s, o) => s + o.total, 0);
  const totalBiaya = expenses.reduce((s, ex) => s + ex.nominal, 0);
  const stokPersen = stok + terjual > 0 ? Math.round((stok / (stok + terjual)) * 100) : 0;

  const filteredOrders = orders.filter((o) => {
    const matchJalur = filterJalur === 'Semua' || o.jalur === filterJalur;
    const matchCari = o.pembeli.toLowerCase().includes(cari.toLowerCase());
    return matchJalur && matchCari;
  });

  return (
    <div className="min-h-screen bg-slate-100/90 font-sans text-slate-800 pb-12">
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-800 text-white pt-7 pb-16 px-4 md:px-8 shadow-md">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between md:items-center gap-4">
          <div>
            <span className="inline-block bg-emerald-950/50 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-medium text-emerald-200 mb-2">
              Gudang Aktif: Karawang → Bekasi
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold">🌾 BERAS ARINDA</h1>
            <p className="text-emerald-100/80 text-sm mt-1">Sistem Kontrol Stok Gudang & Distribusi</p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button onClick={exportCSV} className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer">
              📥 Export Excel (CSV)
            </button>
            <button onClick={tambahStok} className="bg-amber-400 hover:bg-amber-300 text-emerald-950 px-4 py-2.5 rounded-xl text-xs font-extrabold shadow-sm cursor-pointer">
              + Tambah Stok Karawang
            </button>
            <button onClick={resetStok} className="bg-red-500 hover:bg-red-400 text-white font-bold px-4 py-2 rounded-xl">
             Reset Stok
            </button>
            {user ? (
             <button onClick={() => signOut(auth)} className="bg-white/20 text-white font-bold px-4 py-2 rounded-xl">
             Logout {user.email}
            </button>
           ) : (
            <button onClick={() => signInWithPopup(auth, provider)} className="bg-amber-400 text-emerald-950 font-bold px-4 py-2 rounded-xl">
            Login Google
           </button>
           )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 -mt-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold uppercase text-slate-400">Sisa Stok Gudang</span>
              <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">{Math.floor(stok / 25)} Karung</span>
            </div>
            <p className="text-2xl font-extrabold text-slate-900 mt-2">{stok.toLocaleString('id-ID')} <span className="text-sm font-semibold text-slate-400">kg</span></p>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${stokPersen}%` }}></div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <span className="text-xs font-bold uppercase text-emerald-600">💰 Kas Bersih Lunas</span>
            <p className="text-2xl font-extrabold text-emerald-700 mt-2">{rp(lunas - totalBiaya)}</p>
            <p className="text-xs text-slate-400 mt-2">Setelah potong biaya operasional</p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <span className="text-xs font-bold uppercase text-amber-600">⏳ Piutang (Tempo)</span>
            <p className="text-2xl font-extrabold text-amber-600 mt-2">{rp(piutang)}</p>
            <p className="text-xs text-slate-400 mt-2">Menunggu pelunasan gajian</p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold uppercase text-rose-600">Total Biaya Ops</span>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md">Terjual {terjual} kg</span>
            </div>
            <p className="text-2xl font-extrabold text-rose-600 mt-2">{rp(totalBiaya)}</p>
            <p className="text-xs text-slate-400 mt-2">Giling, karung & kirim</p>
          </div>
        </div>

        <FiturTambahan expenses={expenses} onAddExpense={tambahBiaya} onDeleteExpense={hapusBiaya} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <FormOrder
            pembeli={pembeli}
            setPembeli={setPembeli}
            jalur={jalur}
            setJalur={setJalur}
            berat={berat}
            setBerat={setBerat}
            harga={harga}
            setHarga={setHarga}
            status={status}
            setStatus={setStatus}
            onSubmit={tambahOrder}
          />
          <RiwayatPenjualan
            orders={filteredOrders}
            filterJalur={filterJalur}
            setFilterJalur={setFilterJalur}
            cari={cari}
            setCari={setCari}
            onUbahStatus={ubahStatus}
            onHapusOrder={hapusOrder}
          />
        </div>
      </div>
    </div>
  );
}