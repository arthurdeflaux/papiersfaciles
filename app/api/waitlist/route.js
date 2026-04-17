import { NextResponse } from 'next/server';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 });
  }

  const email = String(body?.email || '').trim().toLowerCase();
  const source = String(body?.source || 'landing_page').slice(0, 60);

  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: 'Merci d\'indiquer une adresse email valide.' },
      { status: 400 },
    );
  }

  if (!isSupabaseConfigured) {
    console.warn('[waitlist] Supabase not configured — email non enregistré:', email);
    return NextResponse.json(
      { error: 'Le service d\'inscription n\'est pas encore configuré.' },
      { status: 503 },
    );
  }

  const { error } = await supabase.from('waitlist').insert({ email, source });

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'Cette adresse est déjà inscrite. Merci !' },
        { status: 409 },
      );
    }
    console.error('[waitlist] Supabase error:', error);
    return NextResponse.json(
      { error: 'Une erreur est survenue, réessayez dans un instant.' },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true });
}
