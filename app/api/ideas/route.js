// file: app/api/ideas/route.js
import { NextResponse } from 'next/server';

export async function GET(request) {
  // Ambil semua query params dari request yang masuk
  const { searchParams } = new URL(request.url);

  const baseUrl = 'https://suitmedia-backend.suitdev.com/api/ideas';

  // Teruskan semua query params ke URL tujuan
  const targetUrl = `${baseUrl}?${searchParams.toString()}`;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      // Jika respons dari server luar tidak OK, teruskan errornya
      return new NextResponse(response.statusText, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}