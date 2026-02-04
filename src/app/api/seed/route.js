import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await dbConnect();

    // Check if users already exist to avoid duplicates or overwriting
    // For this seed, we can either clear or just add if missing.
    // Let's just create if they don't exist by email.

    const passwordHash = await bcrypt.hash('password123', 10);

    const usersToSeed = [
      {
        name: 'System Owner',
        email: 'owner@example.com',
        password: passwordHash,
        role: 'owner',
        phone: '1234567890',
        address: 'HQ Address'
      },
      {
        name: 'System Admin',
        email: 'admin@example.com',
        password: passwordHash,
        role: 'admin',
        phone: '0987654321',
        address: 'Admin Office'
      },
      {
        name: 'John Customer',
        email: 'customer@example.com',
        password: passwordHash,
        role: 'customer',
        phone: '1122334455',
        address: '123 Customer St'
      }
    ];

    const createdUsers = [];

    for (const u of usersToSeed) {
      const exists = await User.findOne({ email: u.email });
      if (!exists) {
        const newUser = await User.create(u);
        createdUsers.push(newUser);
      }
    }

    return NextResponse.json({
      message: 'Database seeded successfully',
      created: createdUsers.map(u => u.email),
      note: 'If list is empty, users already existed.'
    }, { status: 200 });

  } catch (error) {
    return NextResponse.json(
      { message: 'Error seeding database', error: error.message },
      { status: 500 }
    );
  }
}
