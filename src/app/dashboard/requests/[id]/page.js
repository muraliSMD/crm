'use client';
import { useEffect, useState, use } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Loader from '@/components/Loader';

export default function RequestDetailPage({ params }) {
    // Next.js 15+ params are async, need to unwrap or use `use`
    // Wait, the prompt said Next.js, versions might vary. Usually params in client comp are props.
    // But in Next 15 `params` prop is a Promise. Let's handle safely.
    // To be safe with new canary versions, let's treat params as a promise if it is one, or object.
    // Actually, `use` hook or async useEffect unwrapping is best.
    const router = useRouter();
    const [unwrappedParams, setUnwrappedParams] = useState(null);
    const [request, setRequest] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // Action states
    const [note, setNote] = useState('');
    const [scheduledTime, setScheduledTime] = useState('');
    const [feedback, setFeedback] = useState('');
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        // Unwrap params for Next.js 15 compat
        if (params instanceof Promise) {
            params.then(setUnwrappedParams);
        } else {
            setUnwrappedParams(params);
        }
    }, [params]);

    useEffect(() => {
        if (!unwrappedParams) return;

        const fetchData = async () => {
            try {
                const [userRes, reqRes] = await Promise.all([
                    axios.get('/api/auth/me'),
                    axios.get(`/api/requests/${unwrappedParams.id}`)
                ]);
                
                if (!userRes.data.user) {
                     router.push('/login');
                     return;
                }
                setUser(userRes.data.user);
                setRequest(reqRes.data.request);
            } catch (err) {
                console.error(err);
                // alert('Error loading details');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [unwrappedParams, router]);

    const handleAction = async (actionType) => {
        setActionLoading(true);
        try {
            const payload = { action: actionType };
            
            if (actionType === 'schedule') {
                payload.scheduledTime = scheduledTime;
                if (note) payload.note = note;
            }
            if (actionType === 'resolve') {
                if (note) payload.note = note;
            }
            if (actionType === 'feedback') {
                payload.feedback = feedback;
            }
             // For just saving a note without changing status
            if (actionType === 'note') {
                payload.note = note;
            }

            const res = await axios.patch(`/api/requests/${unwrappedParams.id}`, payload);
            setRequest(res.data.request);
            setNote('');
            // Optional: Show success
        } catch (err) {
            alert('Action failed: ' + (err.response?.data?.message || err.message));
        } finally {
            setActionLoading(false);
        }
    };

    if (loading) return <div className="p-8"><Loader /></div>;
    if (!request) return <div className="p-8 text-black">Request not found.</div>;

    const isAdminOrOwner = user.role === 'admin' || user.role === 'owner';
    const isCustomer = user.role === 'customer';

    return (
        <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
            <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden">
                <div className="bg-gray-100 px-6 py-4 border-b flex justify-between items-center">
                    <h2 className="text-lg font-bold text-gray-800">Request #{request._id.slice(-6)}</h2>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold 
                        ${request.status === 'resolved' ? 'bg-green-200 text-green-800' : 
                          request.status === 'in-progress' ? 'bg-yellow-200 text-yellow-800' : 
                          'bg-red-200 text-red-800'}`}>
                        {request.status.toUpperCase()}
                    </span>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-gray-500 uppercase text-xs font-semibold tracking-wider">Customer Details</h3>
                        <div className="mt-2 text-gray-900">
                            <p><span className="font-semibold">Name:</span> {request.customerName}</p>
                            <p><span className="font-semibold">Address:</span> {request.address}</p>
                            <p><span className="font-semibold">Category:</span> {request.mainCategory} - {request.subCategory}</p>
                        </div>
                        
                        <h3 className="mt-6 text-gray-500 uppercase text-xs font-semibold tracking-wider">Issue Description</h3>
                        <p className="mt-2 text-gray-700 bg-gray-50 p-3 rounded border">{request.issueDescription}</p>
                    </div>

                    <div>
                        <h3 className="text-gray-500 uppercase text-xs font-semibold tracking-wider">Service Status</h3>
                        {request.assignedAdminId ? (
                            <p className="mt-2 text-gray-900">Assigned to: <span className="font-medium">{request.assignedAdminId.name}</span></p>
                        ) : (
                             <p className="mt-2 text-red-500 italic">Not yet assigned</p>
                        )}

                        {request.scheduledTime && (
                             <div className="mt-4 bg-blue-50 p-3 rounded border border-blue-200">
                                <p className="text-lime-800 font-semibold">Step 2: Scheduled Time</p>
                                <p className="text-blue-900 text-lg">{new Date(request.scheduledTime).toLocaleString()}</p>
                             </div>
                        )}
                        
                        {request.adminNotes && (
                             <div className="mt-4 bg-yellow-50 p-3 rounded border border-yellow-200">
                                <p className="text-yellow-800 font-semibold">Admin Notes</p>
                                <p className="text-gray-800">{request.adminNotes}</p>
                             </div>
                        )}
                        
                         {request.feedback && (
                             <div className="mt-4 bg-green-50 p-3 rounded border border-green-200">
                                <p className="text-green-800 font-semibold">Customer Feedback</p>
                                <p className="text-gray-800">"{request.feedback}"</p>
                             </div>
                        )}
                    </div>
                </div>

                {/* Actions Section */}
                <div className="bg-gray-50 px-6 py-4 border-t">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Actions</h3>
                    
                    {/* ADMIN / OWNER ACTIONS */}
                    {isAdminOrOwner && (
                        <div className="space-y-4">
                            {request.status === 'pending' && (
                                <button 
                                    onClick={() => handleAction('accept')}
                                    disabled={actionLoading}
                                    className="bg-lime-600 text-white px-4 py-2 rounded hover:bg-lime-700"
                                >
                                    Accept Request
                                </button>
                            )}
                            
                            {(request.status === 'in-progress' || request.status === 'pending') && (
                                <div className="bg-white p-4 rounded shadow-sm border space-y-3">
                                    <label className="block text-sm font-medium text-gray-700">Set Schedule & Notes</label>
                                    <input 
                                        type="datetime-local" 
                                        className="border p-2 rounded w-full text-black"
                                        value={scheduledTime}
                                        onChange={(e) => setScheduledTime(e.target.value)}
                                    />
                                    <textarea 
                                        className="border p-2 rounded w-full text-black"
                                        placeholder="Add notes for customer (e.g. estimate, requirements)..."
                                        value={note}
                                        onChange={(e) => setNote(e.target.value)}
                                    />
                                    <div className="flex gap-2">
                                        <button 
                                            onClick={() => handleAction('schedule')}
                                            disabled={actionLoading}
                                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm"
                                        >
                                            Update Schedule/Notes
                                        </button>
                                        <button 
                                            onClick={() => handleAction('resolve')}
                                            disabled={actionLoading}
                                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm"
                                        >
                                            Mark Resolved
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* CUSTOMER ACTIONS */}
                    {isCustomer && (
                         <div className="space-y-4">
                             {request.status === 'resolved' && !request.feedback ? (
                                <div className="bg-white p-4 rounded shadow-sm border space-y-3">
                                    <label className="block text-sm font-medium text-gray-700">Submit Feedback</label>
                                    <textarea 
                                        className="border p-2 rounded w-full text-black"
                                        rows="2"
                                        placeholder="How was the service?"
                                        value={feedback}
                                        onChange={(e) => setFeedback(e.target.value)}
                                    />
                                    <button 
                                        onClick={() => handleAction('feedback')}
                                        disabled={actionLoading}
                                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                                    >
                                        Submit Feedback
                                    </button>
                                </div>
                             ) : (
                                 <p className="text-gray-500 text-sm">
                                     {request.status === 'resolved' 
                                        ? 'Feedback submitted. Thank you!' 
                                        : 'You can provide feedback once the issue is resolved.'}
                                 </p>
                             )}
                         </div>
                    )}
                </div>
                
                 <div className="bg-gray-100 px-6 py-3 border-t text-right">
                    <Link href="/dashboard/requests" className="text-lime-600 hover:underline text-sm font-medium">Back to List</Link>
                </div>
            </div>
        </div>
    );
}
