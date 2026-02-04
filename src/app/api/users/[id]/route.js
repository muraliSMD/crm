import dbConnect from '@/lib/db';
import User from '@/models/User';
import { getDataFromToken } from '@/lib/auth';
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

export async function GET(req, { params }) {
    try {
        const { id } = await params;
        await dbConnect();
        const currentUser = getDataFromToken(req);
        if (!currentUser) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const user = await User.findById(id).select('-password');
        if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 });

        return NextResponse.json({ user }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching user', error: error.message }, { status: 500 });
    }
}

export async function PATCH(req, { params }) {
    try {
        const { id } = await params;
        await dbConnect();
        const currentUser = getDataFromToken(req);
        
        // Allow Owner to edit anyone, OR User to edit themselves
        if (!currentUser || (currentUser.role !== 'owner' && currentUser.userId !== id)) {
             return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        const body = await req.json();
        const updateData = { ...body };
        
        // Security: Prevent non-owners from changing sensitive fields
        if (currentUser.role !== 'owner') {
            delete updateData.role;
            delete updateData.isActive;
        }

        if (updateData.password) {
            updateData.password = await bcrypt.hash(updateData.password, 10);
        }
        delete updateData._id; // prevent id update

        const user = await User.findByIdAndUpdate(id, updateData, { new: true }).select('-password');
        
        return NextResponse.json({ message: 'User updated', user }, { status: 200 });

    } catch (error) {
         return NextResponse.json({ message: 'Error updating user', error: error.message }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        const { id } = await params;
        await dbConnect();
        const currentUser = getDataFromToken(req);

        if (!currentUser || currentUser.role !== 'owner') {
             return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }

        await User.findByIdAndDelete(id);
        
        return NextResponse.json({ message: 'User deleted' }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: 'Error deleting user', error: error.message }, { status: 500 });
    }
}
