import { NextResponse } from 'next/server';
import { getSupabase } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const supabase = getSupabase();
    const { count, error } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true });

    if (error) throw error;

    return NextResponse.json(
      {
        status: 'ok',
        database: 'connected (Supabase API)',
        total_products: count ?? 0,
        mahasiswa: 'Roni Ari Ramadhan - 241011701160',
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Gagal terhubung ke Supabase';
    return NextResponse.json(
      {
        status: 'error',
        database: 'disconnected',
        message,
      },
      { status: 500 }
    );
  }
}