import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const chatId = searchParams.get('chatId');

    const filePath = path.join(process.cwd(), 'JsonDatabase', 'messages.json');
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);

    let messages = data.messages;

    if (chatId) {
      messages = messages.filter((m: any) => m.chatId === chatId);
    } else if (userId) {
      messages = messages.filter(
        (m: any) => m.senderId === userId || m.receiverId === userId
      );
    }

    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}
