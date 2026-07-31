import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get('audio') as File | null;
    
    if (!audioFile) {
      return NextResponse.json({ success: false, error: 'No audio file found' }, { status: 400 });
    }

    // Log prominently to console
    console.log('\n\x1b[36m%s\x1b[0m', '========================================');
    console.log('\x1b[35m%s\x1b[0m', '🎤 NEW VOICE NOTE RECEIVED!');
    
    // Send to Telegram if credentials exist
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    
    if (botToken && chatId) {
      console.log('\x1b[32m%s\x1b[0m', 'Forwarding audio to Telegram...');
      const telegramFormData = new FormData();
      telegramFormData.append("chat_id", chatId);
      // We need to construct a new Blob from the file buffer so we can name it
      const buffer = Buffer.from(await audioFile.arrayBuffer());
      telegramFormData.append("voice", new Blob([buffer]), "voicenote.webm");
      
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendVoice`, {
        method: "POST",
        body: telegramFormData
      });

      if (!response.ok) {
        console.error("Telegram API Error:", await response.text());
      } else {
        console.log('\x1b[32m%s\x1b[0m', 'Successfully sent to Telegram!');
      }
    } else {
      console.log('\x1b[33m%s\x1b[0m', 'No Telegram credentials found. Skipping upload.');
    }
    console.log('\x1b[36m%s\x1b[0m', '========================================\n');
    
    return NextResponse.json({ 
      success: true 
    });
  } catch (err) {
    console.error('Error saving voice note:', err);
    return NextResponse.json({ success: false, error: 'Failed to process voice note' }, { status: 500 });
  }
}
