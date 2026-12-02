import { NextRequest, NextResponse } from 'next/server';
import { validateTilopayConfig } from '@/lib/tilopay';

// NOTA: Ruta de integración TiloPay NO terminada (resto de un intento anterior).
// El flujo de pago real NO la usa (usa /api/tilopay/process-payment + /callback).
// `getTilopayBearerToken` nunca se implementó en @/lib/tilopay; se deja un stub
// que falla de forma explícita para que el archivo compile (Next 16 resuelve los
// imports estáticamente). Si se retoma el flujo S2S, implementarla en @/lib/tilopay.
async function getTilopayBearerToken(): Promise<string> {
  throw new Error('getTilopayBearerToken no está implementado (ruta TiloPay sin terminar).');
}

export async function POST(request: NextRequest) {
  try {
    // Validate configuration
    validateTilopayConfig();

    console.log('🔄 Processing TiloPay authentication request...');

    const bearerToken = await getTilopayBearerToken();

    return NextResponse.json({
      success: true,
      access_token: bearerToken,
      expires_in: 3600, // 1 hour default
    });

  } catch (error) {
    console.error('❌ TiloPay Auth API Error:', error);

    const errorMessage = error instanceof Error ? error.message : 'Unknown authentication error';
    
    return NextResponse.json(
      {
        success: false,
        error: 'Authentication failed',
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST for authentication.' },
    { status: 405 }
  );
}