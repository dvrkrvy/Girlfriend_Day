import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get('audio') as File | null;
    
    if (!audioFile) {
      return NextResponse.json({ success: false, error: 'No audio file found' }, { status: 400 });
    }

    const buffer = Buffer.from(await audioFile.arrayBuffer());
    
    // Create uploads directory if it doesn't exist
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    
    // Generate filename based on timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `voicenote_${timestamp}.webm`;
    const filePath = path.join(uploadDir, filename);
    
    // Write file
    fs.writeFileSync(filePath, buffer);
    
    // Log prominently
    console.log('\n\x1b[36m%s\x1b[0m', '========================================');
    console.log('\x1b[35m%s\x1b[0m', '🎤 NEW VOICE NOTE RECEIVED:');
    console.log('\x1b[32m%s\x1b[0m', `Saved to: ${filePath}`);
    console.log('\x1b[36m%s\x1b[0m', '========================================\n');
    
    return NextResponse.json({ 
      success: true, 
      url: `/uploads/${filename}`
    });
  } catch (err) {
    console.error('Error saving voice note:', err);
    return NextResponse.json({ success: false, error: 'Failed to save voice note' }, { status: 500 });
  }
}
