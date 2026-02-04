import dbConnect from '@/lib/db';
import User from '@/models/User';
import { getDataFromToken } from '@/lib/auth';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function GET(req) {
  try {
    await dbConnect();
    const currentUser = getDataFromToken(req);

    if (!currentUser) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    // Role-based access control
    if (currentUser.role === 'customer') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const roleFilter = searchParams.get('role');

    let query = {};
    if (roleFilter) {
      query.role = roleFilter;
    }

    // Admin can only see customers?
    // "admin only can see customers and owner can see both admin and customers"
    if (currentUser.role === 'admin') {
       query.role = 'customer';
    }
    
    // Owner can see everything, or filter by what they want.

    const users = await User.find(query).select('-password').sort({ createdAt: -1 });
    return NextResponse.json({ users }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: 'Error fetching users', error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const currentUser = getDataFromToken(req);

    if (!currentUser || currentUser.role !== 'owner') {
      return NextResponse.json({ message: 'Forbidden: Only Owner can create Admins' }, { status: 403 });
    }

    const { name, email, password, phone, address } = await req.json();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await User.create({
        name,
        email,
        password: hashedPassword,
        phone,
        address,
        role: 'admin'
    });

    return NextResponse.json({ message: 'Admin created successfully', user: newAdmin }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ message: 'Error creating admin', error: error.message }, { status: 500 });
  }
}
