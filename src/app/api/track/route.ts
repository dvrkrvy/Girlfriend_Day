import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Log prominently to the terminal
    console.log('\n\x1b[36m%s\x1b[0m', '========================================');
    console.log('\x1b[35m%s\x1b[0m', '💌 USER ACTION RECEIVED:');
    console.log('\x1b[32m%s\x1b[0m', `Action: ${body.action}`);
    if (body.details) {
      console.log('\x1b[33m%s\x1b[0m', `Details: ${JSON.stringify(body.details, null, 2)}`);
    }
    console.log('\x1b[36m%s\x1b[0m', '========================================\n');
    
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Error in track route:', err);
    return NextResponse.json({ success: false, error: 'Failed to process track event' }, { status: 500 });
  }
}
