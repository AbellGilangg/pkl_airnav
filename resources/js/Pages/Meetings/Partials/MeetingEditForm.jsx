import { useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function MeetingEditForm({ meeting, closeModal, rooms }) {

    const toLocalISOString = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const tzoffset = date.getTimezoneOffset() * 60000;
        const localISOTime = (new Date(date.getTime() - tzoffset)).toISOString().slice(0, 16);
        return localISOTime;
    };

    const { data, setData, put, processing, errors } = useForm({
        title: meeting.title || '',
        description: meeting.description || '',
        room_id: meeting.room_id || '',
        start_time: toLocalISOString(meeting.start_time),
        end_time: toLocalISOString(meeting.end_time),
        location_type: meeting.location_type || 'offline',
        location: meeting.location || '',
        link: meeting.link || '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('meetings.update', meeting.id), {
            onSuccess: () => closeModal(),
            preserveScroll: true,
        });
    };

    return (
        <form onSubmit={submit} className="p-6 space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Edit Jadwal Rapat</h2>
            <div>
                <InputLabel htmlFor="title" value="Judul Rapat" />
                <TextInput id="title" value={data.title} onChange={e => setData('title', e.target.value)} className="w-full" required />
                <InputError message={errors.title} className="mt-2" />
            </div>
             <div>
                <InputLabel htmlFor="description" value="Deskripsi (Opsional)" />
                <textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm" rows="3"></textarea>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        <select value={data.room_id || ''} onChange={e => setData('room_id', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm">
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
            <div className="flex justify-end gap-x-4 pt-4">
                <SecondaryButton type="button" onClick={closeModal}>Batal</SecondaryButton>
                <PrimaryButton disabled={processing}>Update Jadwal</PrimaryButton>
            </div>
        </form>
    );
}