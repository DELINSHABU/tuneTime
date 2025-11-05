import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const studentId = searchParams.get('studentId');
    const teacherId = searchParams.get('teacherId');
    const status = searchParams.get('status');

    const filePath = path.join(process.cwd(), 'JsonDatabase', 'bookings.json');
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);

    let bookings = data.bookings;

    if (studentId) {
      bookings = bookings.filter((b: any) => b.studentId === studentId);
    }

    if (teacherId) {
      bookings = bookings.filter((b: any) => b.teacherId === teacherId);
    }

    if (status) {
      bookings = bookings.filter((b: any) => b.status === status);
    }

    return NextResponse.json(bookings);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
  }
}
