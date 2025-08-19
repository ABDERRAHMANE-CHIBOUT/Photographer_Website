import { NextRequest, NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email } = body;
    if (!name || !email) {
      return NextResponse.json({ message: 'Name and email are required' }, { status: 400 });
    }
    const client = await clientPromise;
    const db = client.db();
    const collection = db.collection('users');
    const result = await collection.insertOne({ name, email });
    return NextResponse.json({ message: 'User added', userId: result.insertedId }, { status: 201 });
  } catch (error: any) {
    console.error('API /api/add-user error:', error);
    return NextResponse.json({ message: 'Internal server error', error: error?.message || error }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Method not allowed' }, { status: 405 });
}
