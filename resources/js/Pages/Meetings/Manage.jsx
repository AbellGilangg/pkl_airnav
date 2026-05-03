import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import Modal from '@/Components/Modal';
import MeetingEditForm from '@/Pages/Meetings/Partials/MeetingEditForm';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';

export default function Manage({ meetings, rooms }) {
    const [editingMeeting, setEditingMeeting] = useState(null);
    const [deletingMeeting, setDeletingMeeting] = useState(null);

    const confirmMeetingDeletion = (meeting) => {
        setDeletingMeeting(meeting);
    };

    const deleteMeeting = (e) => {
        e.preventDefault();
        router.delete(route('meetings.destroy', deletingMeeting.id), {
            preserveScroll: true,
            onSuccess: () => setDeletingMeeting(null),
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Kelola Jadwal Rapat" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Kelola Jadwal Rapat</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3">Judul Rapat</th>
                                        <th className="px-6 py-3">Penyelenggara</th>
                                        <th className="px-6 py-3">Lokasi</th>
                                        <th className="px-6 py-3">Waktu Mulai</th>
                                        <th className="px-6 py-3 text-right">Aksi</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {meetings.data.map(meeting => (
                                        <tr key={meeting.id} className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">{meeting.title}</td>
                                            <td className="px-6 py-4">{meeting.user.name}</td>
                                            <td className="px-6 py-4">{meeting.room ? meeting.room.name : (meeting.location || 'Online')}</td>
                                            <td className="px-6 py-4">{new Date(meeting.start_time).toLocaleString('id-ID', { timeZone: 'Asia/Makassar' })}</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button onClick={() => setEditingMeeting(meeting)} className="font-medium text-indigo-600 hover:underline">Edit</button>
                                                <button onClick={() => confirmMeetingDeletion(meeting)} className="font-medium text-red-600 hover:underline">Hapus</button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={!!editingMeeting} onClose={() => setEditingMeeting(null)} maxWidth="2xl">
                {editingMeeting && <MeetingEditForm meeting={editingMeeting} closeModal={() => setEditingMeeting(null)} rooms={rooms} />}
            </Modal>

            <Modal show={!!deletingMeeting} onClose={() => setDeletingMeeting(null)}>
                <form onSubmit={deleteMeeting} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900">
                        Apakah Anda yakin ingin menghapus agenda ini?
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                        Agenda "{deletingMeeting?.title}" akan dihapus secara permanen. Aksi ini tidak dapat dibatalkan.
                    </p>
                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={() => setDeletingMeeting(null)}>Batal</SecondaryButton>
                        <DangerButton className="ms-3">
                            Ya, Hapus
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </AuthenticatedLayout>
    );
}