import dbConnect from '@/lib/db';
import ServiceRequest from '@/models/ServiceRequest';
import { getDataFromToken } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
  try {
    const { id } = await params; // await params in Next.js 15+ if needed, or standard access
    await dbConnect();
    const currentUser = getDataFromToken(req);

    if (!currentUser) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    const request = await ServiceRequest.findById(id)
      .populate('customerId', 'name email phone')
      .populate('assignedAdminId', 'name email');

    if (!request) {
      return NextResponse.json({ message: 'Request not found' }, { status: 404 });
    }

    // Authorization check
    if (currentUser.role === 'customer' && request.customerId._id.toString() !== currentUser.userId) {
       return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    return NextResponse.json({ request }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: 'Error fetching request', error: error.message }, { status: 500 });
  }
}

export async function PATCH(req, { params }) {
  try {
    const { id } = await params;
    await dbConnect();
    const currentUser = getDataFromToken(req);

    if (!currentUser) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    const request = await ServiceRequest.findById(id);
    if (!request) return NextResponse.json({ message: 'Request not found' }, { status: 404 });

    const body = await req.json();
    const { action, note, scheduledTime, feedback } = body; 
    // Action can be: 'accept', 'schedule', 'resolve', 'feedback'

    // ADMIN ACTIONS
    if (currentUser.role === 'admin') {
      if (action === 'accept') {
        request.status = 'in-progress';
        request.assignedAdminId = currentUser.userId;
      } 
      else if (action === 'schedule') {
        if (scheduledTime) request.scheduledTime = scheduledTime;
        if (note) request.adminNotes = note; 
      } 
      else if (action === 'resolve') {
         request.status = 'resolved';
         if (note) request.adminNotes = note;
      }
      else if (note) {
          // Just updating note
          request.adminNotes = note;
      }
    }

    // CUSTOMER ACTIONS
    if (currentUser.role === 'customer') {
        if (request.customerId.toString() !== currentUser.userId) {
            return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
        }
        
        if (action === 'feedback') {
            if (request.status !== 'resolved') {
                return NextResponse.json({ message: 'Cannot give feedback on unresolved request' }, { status: 400 });
            }
            request.feedback = feedback;
        }
    }

    // OWNER ACTIONS (Can do everything admin can, functionally)
    if (currentUser.role === 'owner') {
         if (action === 'assign' && body.adminId) {
             request.assignedAdminId = body.adminId;
             request.status = 'in-progress';
         }
         // ... helper logic if owner wants to intervene
    }

    await request.save();
    return NextResponse.json({ message: 'Request updated', request }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ message: 'Error updating request', error: error.message }, { status: 500 });
  }
}
