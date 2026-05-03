import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Create({ rooms, preselected_room_id }) {
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        description: '',
        room_id: preselected_room_id || '',
        start_time: '',
        end_time: '',
        location_type: 'offline',
        location: '',
        link: '',
        preselected_room_id: preselected_room_id || '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('meetings.store'));
    };

    return (
        <AuthenticatedLayout>
            <Head title="Tambah Jadwal Rapat" />
            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Tambahkan Jadwal Rapat</h2>
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel htmlFor="title" value="Judul Rapat" />
                                <TextInput id="title" value={data.title} onChange={e => setData('title', e.target.value)} className="w-full" required />
                                <InputError message={errors.title} className="mt-2" />
                            </div>
                            <div>
                                <InputLabel htmlFor="description" value="Deskripsi (Opsional)" />
                                <textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm" rows="4"></textarea>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <InputLabel htmlFor="start_time" value="Waktu Mulai" />
                                    <TextInput type="datetime-local" id="start_time" value={data.start_time} onChange={e => setData('start_time', e.target.value)} className="w-full" required />
                                    <InputError message={errors.start_time} className="mt-2" />
                                </div>
                                <div>
                                    <InputLabel htmlFor="end_time" value="Waktu Selesai" />
                                    <TextInput type="datetime-local" id="end_time" value={data.end_time} onChange={e => setData('end_time', e.target.value)} className="w-full" required />
                                    <InputError message={errors.end_time} className="mt-2" />
                                </div>
                            </div>
                            <div>
                                <InputLabel value="Tipe Lokasi" />
                                <div className="flex gap-x-6 mt-2">
                                    <label className="flex items-center"><input type="radio" name="location_type" value="offline" checked={data.location_type === 'offline'} onChange={e => setData('location_type', e.target.value)} /><span className="ml-2">Offline</span></label>
                                    <label className="flex items-center"><input type="radio" name="location_type" value="online" checked={data.location_type === 'online'} onChange={e => setData('location_type', e.target.value)} /><span className="ml-2">Online</span></label>
                                </div>
                            </div>

                            {data.location_type === 'offline' && (
                                <>
                                    <div>
                                        <InputLabel htmlFor="room_id" value="Ruangan Internal (Opsional)" />
                                        <select value={data.room_id} onChange={e => setData('room_id', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm">
                                            <option value="">Pilih Ruangan</option>
                                            {rooms.map(room => (
                                                <option key={room.id} value={room.id}>{room.name}</option>
                                            ))}
                                        </select>
                                        <InputError message={errors.room_id} className="mt-2" />
                                    </div>
                                    <div>
                                        <InputLabel htmlFor="location" value="Lokasi Lainnya (Wajib jika tidak memilih ruangan)" />
                                        <TextInput id="location" value={data.location} onChange={e => setData('location', e.target.value)} className="w-full" />
                                        <InputError message={errors.location} className="mt-2" />
                                    </div>
                                </>
                            )}

                            {data.location_type === 'online' && (
                                <div>
                                    <InputLabel htmlFor="link" value="Link Zoom/Meet (Wajib)" />
                                    <TextInput id="link" value={data.link} onChange={e => setData('link', e.target.value)} className="w-full" />
                                    <InputError message={errors.link} className="mt-2" />
                                </div>
                            )}

                            <div className="flex justify-end">
                                <PrimaryButton disabled={processing}>Simpan Jadwal</PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}