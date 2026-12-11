import { revalidatePath } from 'next/cache';
import { getSupabase } from '@/lib/db';
import ScrollReveal from '@/components/ScrollReveal';

export const dynamic = 'force-dynamic';


interface Product {
  id: number;
  name: string;
  price: number;
  description: string | null;
  created_at: string;
}

async function getProducts(): Promise<Product[]> {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('Gagal mengambil data:', error.message);
      return [];
    }

    return (data as Product[]) || [];
  } catch (error) {
    console.error('Koneksi error:', error);
    return [];
  }
}

export default async function HomePage() {
  const products = await getProducts();

  async function addProduct(formData: FormData) {
    'use server';
    const name = formData.get('name')?.toString().trim();
    const price = parseInt(formData.get('price')?.toString() || '0', 10);
    const description = formData.get('description')?.toString().trim() || '';

    if (!name || isNaN(price) || price <= 0) return;

    const supabase = getSupabase();
    const { error } = await supabase
      .from('products')
      .insert([{ name, price, description }]);

    if (error) {
      console.error('Gagal menyimpan produk:', error.message);
      return;
    }

    revalidatePath('/');
  }

  return (
    <div className="min-h-screen bg-[#f5ead8] text-[#1f3b60] selection:bg-[#ffc24f] selection:text-[#1f3b60]">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-[#f5ead8]/90 backdrop-blur-md border-b border-[#1f3b60]/15">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-[#ffc24f] border-2 border-[#1f3b60] inline-block" />
            <span className="font-serif font-extrabold tracking-tight text-xl text-[#1f3b60]">
              Nasi Kepal Nusantara
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-7 text-sm font-semibold text-[#1f3b60]/80">
            <a href="#tentang" className="hover:text-[#1f3b60] transition">
              Tentang
            </a>
            <a href="#daftar-menu" className="hover:text-[#1f3b60] transition">
              Daftar Menu
            </a>
            <a
              href="#kelola-produk"
              className="px-6 py-2.5 rounded-full bg-[#1f3b60] text-[#f5ead8] font-bold hover:bg-[#1f3b60]/90 transition shadow-sm"
            >
              + Tambah Menu
            </a>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <section
        id="tentang"
        className="relative overflow-hidden border-b border-[#1f3b60]/15"
      >
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block px-4 py-1.5 rounded-full bg-[#ffc24f] text-[#1f3b60] font-bold text-xs uppercase tracking-widest">
              Katalog Resmi UMKM Fresh Setiap Pagi
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.12] text-[#1f3b60]">
              Nasi Kepal Hangat dengan{' '}
              <span className="underline decoration-[#ffc24f] decoration-4 underline-offset-8">
                Isian Melimpah
              </span>{' '}
              di Tengah.
            </h1>
            <p className="text-[#1f3b60]/80 text-base sm:text-lg max-w-xl leading-relaxed">
              Dibuat segar setiap pagi dari beras pulen pilihan dengan beragam
              lauk khas Nusantara di bagian tengah—murni tanpa rumput laut,
              praktis disantap kapan saja.
            </p>
            <div className="pt-3 flex flex-wrap gap-4">
              <a
                href="#daftar-menu"
                className="px-8 py-4 rounded-full bg-[#1f3b60] hover:bg-[#162b47] text-[#f5ead8] font-bold text-sm transition shadow-md"
              >
                Lihat Daftar Menu & Harga ↓
              </a>
              <a
                href="#kelola-produk"
                className="px-8 py-4 rounded-full bg-[#ffc24f] hover:bg-[#f5b63b] text-[#1f3b60] font-bold text-sm transition shadow-sm"
              >
                Input Produk Baru
              </a>
            </div>
          </div>

          {/* Kartu Sorotan Deep Ocean Blue & Golden Marigold */}
          <div className="lg:col-span-5">
            <div className="bg-[#1f3b60] text-[#f5ead8] p-8 sm:p-9 rounded-3xl shadow-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-[#ffc24f]">
                Keunggulan Nasi Kepal Nusantara
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-2 leading-snug text-white">
                Cita Rasa Autentik Nasi & Lauk Nusantara
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm font-medium">
                <li className="flex items-center gap-3.5 bg-white/10 px-4 py-3.5 rounded-2xl">
                  <span className="w-7 h-7 rounded-full bg-[#ffc24f] text-[#1f3b60] font-extrabold text-xs flex items-center justify-center shrink-0">
                    01
                  </span>
                  <span>Tanpa balutan rumput laut, murni nasi pulen hangat</span>
                </li>
                <li className="flex items-center gap-3.5 bg-white/10 px-4 py-3.5 rounded-2xl">
                  <span className="w-7 h-7 rounded-full bg-[#ffc24f] text-[#1f3b60] font-extrabold text-xs flex items-center justify-center shrink-0">
                    02
                  </span>
                  <span>Topping bumbu melimpah padat di bagian tengah</span>
                </li>
                <li className="flex items-center gap-3.5 bg-white/10 px-4 py-3.5 rounded-2xl">
                  <span className="w-7 h-7 rounded-full bg-[#ffc24f] text-[#1f3b60] font-extrabold text-xs flex items-center justify-center shrink-0">
                    03
                  </span>
                  <span>Harga terjangkau untuk sarapan & bekal harian</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ETALASE MACAM-MACAM MENU & HARGA */}
      <section id="daftar-menu" className="max-w-6xl mx-auto px-6 py-20">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1f3b60]/15 pb-6 mb-10">
            <div>
              <p className="text-[#1f3b60]/70 font-bold text-xs uppercase tracking-widest">
                Pilihan Varian Rasa
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight mt-1 text-[#1f3b60]">
                Daftar Menu & Harga
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#ffc24f] text-sm font-bold text-[#1f3b60]">
              <span>Total Tersedia:</span>
              <span className="font-extrabold">{products.length} Menu</span>
            </div>
          </div>
        </ScrollReveal>

        {products.length === 0 ? (
          <ScrollReveal>
            <div className="bg-white/60 border-2 border-dashed border-[#1f3b60]/25 rounded-3xl p-12 text-center">
              <p className="font-serif text-xl font-bold text-[#1f3b60]">
                Belum ada daftar menu di database Supabase
              </p>
              <p className="text-sm text-[#1f3b60]/75 mt-1 mb-6">
                Gulir ke bawah untuk menambahkan varian menu Nasi Kepal pertama kamu.
              </p>
              <a
                href="#kelola-produk"
                className="inline-block px-7 py-3 rounded-full bg-[#1f3b60] text-[#f5ead8] font-bold text-sm hover:bg-[#162b47] transition"
              >
                Tambah Menu Sekarang ↓
              </a>
            </div>
          </ScrollReveal>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((item, index) => (
              <ScrollReveal key={item.id} delay={index * 80}>
                <article className="h-full flex flex-col justify-between bg-white/80 backdrop-blur-sm border border-[#1f3b60]/15 hover:border-[#1f3b60] rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3.5 py-1 rounded-full bg-[#ffc24f] text-[#1f3b60] text-xs font-extrabold">
                        Varian #{products.length - index}
                      </span>
                      <span className="text-xs text-[#1f3b60]/60 font-semibold">
                        Tersedia
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1f3b60] group-hover:underline decoration-[#ffc24f] decoration-2 underline-offset-4">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#1f3b60]/75 mt-2.5 leading-relaxed">
                      {item.description || 'Nasi kepal hangat dengan isian spesial di bagian tengah.'}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#1f3b60]/10 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-[#1f3b60]/60 font-bold">
                      Harga Satuan
                    </span>
                    <span className="px-4 py-1.5 rounded-full bg-[#1f3b60] text-[#ffc24f] text-base font-extrabold">
                      Rp{Number(item.price).toLocaleString('id-ID')}
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {/* 3. FORM INPUT PRODUK */}
      <section
        id="kelola-produk"
        className="bg-[#ffc24f] text-[#1f3b60] py-20 border-t border-[#1f3b60]/15"
      >
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block px-4 py-1.5 rounded-full bg-[#1f3b60] text-[#f5ead8] text-xs font-bold uppercase tracking-widest">
                  Manajemen Katalog
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Tambahkan Varian Menu Baru
                </h2>
                <p className="text-[#1f3b60]/85 font-medium text-sm leading-relaxed">
                  Setiap menu yang ditambahkan melalui formulir ini akan langsung
                  tersimpan ke database terkelola <strong>Supabase</strong> dan
                  otomatis tampil di etalase katalog atas.
                </p>
              </div>

              <div className="lg:col-span-7 bg-[#f5ead8] text-[#1f3b60] p-7 sm:p-9 rounded-3xl shadow-xl border border-[#1f3b60]/15">
                <form action={addProduct} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1f3b60]/80 mb-1.5">
                      Nama Menu Produk
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Contoh: Nasi Kepal Ayam Balado"
                      className="w-full px-5 py-3 bg-white border border-[#1f3b60]/20 rounded-full text-sm text-[#1f3b60] placeholder-[#1f3b60]/40 focus:outline-none focus:border-[#1f3b60] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1f3b60]/80 mb-1.5">
                      Harga (Rp)
                    </label>
                    <input
                      type="number"
                      name="price"
                      required
                      min="500"
                      placeholder="10000"
                      className="w-full px-5 py-3 bg-white border border-[#1f3b60]/20 rounded-full text-sm text-[#1f3b60] placeholder-[#1f3b60]/40 focus:outline-none focus:border-[#1f3b60] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#1f3b60]/80 mb-1.5">
                      Deskripsi Isian Tengah
                    </label>
                    <textarea
                      name="description"
                      rows={3}
                      placeholder="Contoh: Nasi pulen hangat dengan suwiran ayam balado pedas manis di bagian tengah."
                      className="w-full px-5 py-3.5 bg-white border border-[#1f3b60]/20 rounded-3xl text-sm text-[#1f3b60] placeholder-[#1f3b60]/40 focus:outline-none focus:border-[#1f3b60] transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#1f3b60] hover:bg-[#162b47] text-[#f5ead8] font-bold py-4 rounded-full text-sm transition cursor-pointer shadow-md"
                  >
                    Simpan ke Katalog Database
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer Identitas Mahasiswa */}
      <footer className="bg-[#1f3b60] text-[#f5ead8] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <span>
            Dibuat oleh <strong className="text-[#ffc24f]">Roni Ari Ramadhan</strong> — NIM{' '}
            <strong className="text-[#ffc24f]">241011701160</strong>
          </span>
          <span className="text-[#f5ead8]/75">Tugas Cloud Computing • PaaS Vercel & Supabase</span>
        </div>
      </footer>
    </div>
  );
}