import { getDataFromToken } from '@/lib/auth';
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function GET(req) {
  try {
    // Basic check for token validity
    const tokenData = getDataFromToken(req);
    
    if (!tokenData) {
      return NextResponse.json({ message: 'Not authenticated', user: null }, { status: 200 });
    }

    await dbConnect();
    const user = await User.findById(tokenData.userId).select('-password');
    
    if (!user) {
         return NextResponse.json({ message: 'User not found', user: null }, { status: 200 });
    }

    return NextResponse.json({ user }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: 'Error', error: error.message }, { status: 500 });
  }
}
