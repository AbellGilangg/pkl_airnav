import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import DangerButton from '@/Components/DangerButton';

export default function Index({ rooms }) {
    const { auth } = usePage().props;
    const [confirmingRoomDeletion, setConfirmingRoomDeletion] = useState(false);
    const [roomToDelete, setRoomToDelete] = useState(null);

    const confirmRoomDeletion = (room) => {
        setRoomToDelete(room);
        setConfirmingRoomDeletion(true);
    };

    const deleteRoom = () => {
        if (roomToDelete) {
            router.delete(route('rooms.destroy', roomToDelete.id), {
                onSuccess: () => closeModal(),
            });
        }
    };

    const closeModal = () => {
        setConfirmingRoomDeletion(false);
        setRoomToDelete(null);
    };

    return (
        <AuthenticatedLayout>
            <Head title="Daftar Ruangan" />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-800">Daftar Ruangan</h2>
                        {auth.user.role === 'admin' && (
                            <Link href={route('rooms.create')} className="bg-blue-800 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700 transition">
                                + Tambah Ruangan
                            </Link>
                        )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rooms.map(room => (
                            <div key={room.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                                <Link href={route('rooms.show', room.id)}>
                                    <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${room.image ? '/storage/' + room.image : 'https://via.placeholder.com/400x250/E2E8F0/94A3B8?text=No+Image'})` }}></div>
                                </Link>
                                <div className="p-4">
                                    <h3 className="font-bold text-lg text-gray-900">{room.name}</h3>
                                    <p className="text-sm text-gray-600">{room.location}</p>
                                    {auth.user.role === 'admin' && (
                                        <div className="mt-4 flex gap-x-2">
                                            <Link href={route('rooms.edit', room.id)} className="text-sm bg-yellow-500 text-white font-semibold py-1 px-3 rounded-md hover:bg-yellow-400">Edit</Link>
                                            <button onClick={() => confirmRoomDeletion(room)} className="text-sm bg-red-600 text-white font-semibold py-1 px-3 rounded-md hover:bg-red-500">Hapus</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Modal show={confirmingRoomDeletion} onClose={closeModal}>
                <div className="p-6">
                    <h2 className="text-lg font-medium text-gray-900">
                        Apakah Anda yakin ingin menghapus ruangan ini?
                    </h2>
                    
                    {roomToDelete && roomToDelete.meetings_count > 0 && (
                        <p className="mt-2 text-sm text-yellow-600 bg-yellow-50 p-3 rounded-md">
                            <strong>Peringatan:</strong> Ruangan "{roomToDelete.name}" memiliki {roomToDelete.meetings_count} agenda terjadwal. Menghapus ruangan ini akan menghapus semua agenda di dalamnya.
                        </p>
                    )}

                    <p className="mt-4 text-sm text-gray-600">
                        Aksi ini tidak dapat dibatalkan.
                    </p>

                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal}>Batal</SecondaryButton>
                        <DangerButton onClick={deleteRoom} className="ms-3">
                            Ya, Hapus Ruangan
                        </DangerButton>
                    </div>
                </div>
            </Modal>
        </AuthenticatedLayout>
    );
}