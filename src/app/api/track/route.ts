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
    
    // Send to Telegram if credentials exist
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    
    if (botToken && chatId) {
      let text = `💌 <b>Girlfriend Day Action</b>\n\n<b>Action:</b> ${body.action}`;
      if (body.details) {
        text += `\n<b>Details:</b> <code>${JSON.stringify(body.details)}</code>`;
      }
      
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "HTML"
        })
      });

      if (!response.ok) {
         console.error("Telegram Error:", await response.text());
      }
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Error in track route:', err);
    return NextResponse.json({ success: false, error: 'Failed to process track event' }, { status: 500 });
  }
}
