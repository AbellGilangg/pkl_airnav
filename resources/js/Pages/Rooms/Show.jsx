import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react';
import Modal from '@/Components/Modal';
import MeetingEditForm from '@/Pages/Meetings/Partials/MeetingEditForm';

export default function Show({ room, meetings, allRooms }) {
    const { auth } = usePage().props;
    const [editingMeeting, setEditingMeeting] = useState(null);

    const deleteAgenda = (meetingId) => {
        if (confirm('Yakin ingin menghapus agenda ini?')) {
            router.delete(route('meetings.destroy', meetingId), {
                preserveScroll: true,
            });
        }
    };

    const formatMeetingTime = (start, end) => {
        const startTime = new Date(start).toLocaleTimeString('id-ID', { timeStyle: 'short', timeZone: 'Asia/Makassar' });
        const endTime = new Date(end).toLocaleTimeString('id-ID', { timeStyle: 'short', timeZone: 'Asia/Makassar' });
        const date = new Date(start).toLocaleDateString('id-ID', { dateStyle: 'long', timeZone: 'Asia/Makassar' });

        return `${date}, Pukul ${startTime} - ${endTime} WITA`;
    };

    return (
        <AuthenticatedLayout>
            <Head title={room.name} />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row gap-8">
                        <div className="w-full md:w-[40%] flex-shrink-0">
                            <img src={room.image ? `/storage/${room.image}` : 'https://via.placeholder.com/800x600/E2E8F0/94A3B8?text=No+Image'} alt={room.name} className="w-full h-auto object-cover rounded-lg shadow-md" />
                            <div className="mt-4 bg-white p-4 rounded-lg shadow-md">
                                <h2 className="text-2xl font-bold">{room.name}</h2>
                                <p className="text-gray-600 mt-1">{room.location}</p>
                                {room.capacity && (
                                    <div className="flex items-center text-gray-600 mt-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                        </svg>
                                        <span>Kapasitas: {room.capacity} orang</span>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="w-full md:w-[60%]">
                            <div className="bg-white p-6 rounded-lg shadow-md min-h-full">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-xl font-bold">Agenda Ruangan</h2>
                                    {auth.user.role === 'admin' && (
                                        <Link href={route('meetings.create', { room: room.id })} className="bg-blue-800 text-white font-semibold text-sm py-2 px-3 rounded-lg hover:bg-blue-700">
                                            + Tambah Agenda
                                        </Link>
                                    )}
                                </div>
                                <div className="space-y-4">
                                    {meetings.length > 0 ? meetings.map(meeting => (
                                        <div key={meeting.id} className="border p-4 rounded-md bg-gray-50">
                                            <div className="flex justify-between items-start">
                                                <h3 className="font-bold text-lg">{meeting.title}</h3>
                                                {auth.user.role === 'admin' && (
                                                    <div className="flex gap-x-2 flex-shrink-0">
                                                        <button onClick={() => setEditingMeeting(meeting)} className="text-sm bg-yellow-500 text-white font-semibold py-1 px-3 rounded-md hover:bg-yellow-400 transition-colors">Edit</button>
                                                        <button onClick={() => deleteAgenda(meeting.id)} className="text-sm bg-red-600 text-white font-semibold py-1 px-3 rounded-md hover:bg-red-500 transition-colors">Hapus</button>
                                                    </div>
                                                )}
                                            </div>
                                            <p className="text-sm text-gray-500">{formatMeetingTime(meeting.start_time, meeting.end_time)}</p>
                                            <p className="text-sm mt-2 text-gray-700">{meeting.description}</p>
                                            <p className="text-xs mt-1 text-gray-500">Dibuat oleh: {meeting.user.name}</p>
                                        </div>
                                    )) : (
                                        <div className="text-center text-gray-500 py-10">
                                            <p>Belum ada agenda di ruangan ini.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={!!editingMeeting} onClose={() => setEditingMeeting(null)} maxWidth="2xl">
                {editingMeeting && <MeetingEditForm meeting={editingMeeting} closeModal={() => setEditingMeeting(null)} rooms={allRooms} />}
            </Modal>
        </AuthenticatedLayout>
    );
}