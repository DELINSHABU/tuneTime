import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const teacherId = searchParams.get('teacherId');
    const id = searchParams.get('id');
    const instrument = searchParams.get('instrument');

    const filePath = path.join(process.cwd(), 'JsonDatabase', 'classes.json');
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);

    let classes = data.classes;

    if (id) {
      const classItem = classes.find((c: any) => c.id === id);
      return NextResponse.json(classItem || null);
    }

    if (teacherId) {
      classes = classes.filter((c: any) => c.teacherId === teacherId);
    }

    if (instrument) {
      classes = classes.filter((c: any) => c.instrument === instrument);
    }

    return NextResponse.json(classes);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch classes' }, { status: 500 });
  }
}
