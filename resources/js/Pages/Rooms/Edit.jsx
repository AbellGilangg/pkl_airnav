import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import PrimaryButton from '@/Components/PrimaryButton';
import SecondaryButton from '@/Components/SecondaryButton';

export default function Edit({ room }) {
    const { data, setData, post, processing, errors } = useForm({
        name: room.name,
        location: room.location,
        capacity: room.capacity || '',
        image: null,
        _method: 'put',
    });

    function submit(e) {
        e.preventDefault();
        router.post(route('rooms.update', room.id), data, {
            forceFormData: true,
        });
    }

    return (
        <AuthenticatedLayout>
            <Head title={`Edit: ${room.name}`} />
            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Ruangan</h2>
                        <form onSubmit={submit} className="space-y-6">
                            <div>
                                <InputLabel htmlFor="name" value="Nama Ruangan" />
                                <TextInput id="name" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full" required />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="location" value="Lokasi" />
                                <TextInput id="location" value={data.location} onChange={e => setData('location', e.target.value)} className="w-full" required />
                                <InputError message={errors.location} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="capacity" value="Kapasitas (Orang) (Opsional)" />
                                <TextInput type="number" id="capacity" value={data.capacity} onChange={e => setData('capacity', e.target.value)} className="w-full" />
                                <InputError message={errors.capacity} className="mt-2" />
                            </div>

                            <div>
                                <InputLabel htmlFor="image" value="Ganti Foto (Opsional)" />
                                {room.image && <img src={`/storage/${room.image}`} alt="Preview" className="w-48 h-auto rounded-md my-2" />}
                                <input type="file" id="image" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" onChange={e => setData('image', e.target.files[0])} />
                                <InputError message={errors.image} className="mt-2" />
                            </div>

                            <div className="flex justify-end gap-x-4">
                                <Link href={route('rooms.index')}>
                                    <SecondaryButton type="button">Batal</SecondaryButton>
                                </Link>
                                <PrimaryButton disabled={processing}>Update Ruangan</PrimaryButton>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}