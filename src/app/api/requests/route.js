import dbConnect from '@/lib/db';
import ServiceRequest from '@/models/ServiceRequest';
import { getDataFromToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    await dbConnect();
    const currentUser = getDataFromToken(req);

    if (!currentUser || currentUser.role !== 'customer') {
      return NextResponse.json({ message: 'Only customers can raise requests' }, { status: 403 });
    }

    const { mainCategory, subCategory, issueDescription, address } = await req.json();

    const newRequest = await ServiceRequest.create({
      customerId: currentUser.userId,
      customerName: currentUser.name,
      address: address || 'No address provided', // Fallback or fetch from user profile
      mainCategory,
      subCategory,
      issueDescription,
      status: 'pending'
    });

    return NextResponse.json({ message: 'Service request created', request: newRequest }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ message: 'Error creating request', error: error.message }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    await dbConnect();
    const currentUser = getDataFromToken(req);
    if (!currentUser) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    let query = {};

    // Customer sees only their own requests
    if (currentUser.role === 'customer') {
      query.customerId = currentUser.userId;
    }
    // Admin and Owner see all requests (or filtered by status if needed)
    // "admin can accept service request" -> implies they see pending ones.
    
    const requests = await ServiceRequest.find(query)
      .populate('customerId', 'name email phone')
      .populate('assignedAdminId', 'name email')
      .sort({ createdAt: -1 });

    return NextResponse.json({ requests }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: 'Error fetching requests', error: error.message }, { status: 500 });
  }
}
