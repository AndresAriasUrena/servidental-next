import { NextRequest, NextResponse } from 'next/server';
import { validateTilopayConfig } from '@/lib/tilopay';

// NOTA: Ruta de integración TiloPay NO terminada (resto de un intento anterior).
// El flujo de pago real NO la usa. `getTilopaySDKToken` nunca se implementó en
// @/lib/tilopay; stub explícito para que compile bajo Next 16. Ver /auth/route.ts.
async function getTilopaySDKToken(): Promise<string> {
  throw new Error('getTilopaySDKToken no está implementado (ruta TiloPay sin terminar).');
}

export async function POST(request: NextRequest) {
  try {
    // Validate configuration
    validateTilopayConfig();

    console.log('🎫 Processing TiloPay SDK token request...');

    // Get SDK token directly (no Bearer needed for this endpoint)
    const sdkToken = await getTilopaySDKToken();

    return NextResponse.json({
      success: true,
      token: sdkToken,
      message: 'SDK token generated successfully',
    });

  } catch (error) {
    console.error('❌ TiloPay SDK Token API Error:', error);

    const errorMessage = error instanceof Error ? error.message : 'Unknown SDK token error';
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to generate SDK token',
        details: errorMessage,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed. Use POST for SDK token generation.' },
    { status: 405 }
  );
}