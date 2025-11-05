import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const id = searchParams.get('id');

    const filePath = path.join(process.cwd(), 'JsonDatabase', 'users.json');
    const fileContents = await fs.readFile(filePath, 'utf8');
    const data = JSON.parse(fileContents);

    let users = data.users;

    if (id) {
      const user = users.find((u: any) => u.id === id);
      return NextResponse.json(user || null);
    }

    if (role) {
      users = users.filter((u: any) => u.role === role);
    }

    return NextResponse.json(users);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
  }
}
