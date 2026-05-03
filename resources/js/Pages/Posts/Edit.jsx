import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import DangerButton from '@/Components/DangerButton';
import SecondaryButton from '@/Components/SecondaryButton';
import Modal from '@/Components/Modal';
import TextInput from '@/Components/TextInput';
import { Head, useForm, router } from '@inertiajs/react';

export default function Edit({ post }) {
    const [confirmingDeletion, setConfirmingDeletion] = useState(false);

    const { data, setData, post: formPost, processing, errors } = useForm({
        title: post.title,
        body: post.body,
        image: null,
        _method: 'put',
    });

    const submit = (e) => {
        e.preventDefault();
        router.post(route('posts.update', post.id), data);
    };

    const confirmDeletion = (e) => {
        e.preventDefault();
        setConfirmingDeletion(true);
    };

    const deletePost = (e) => {
        e.preventDefault();
        router.delete(route('posts.destroy', post.id), {
            onFinish: () => closeModal(),
        });
    };

    const closeModal = () => {
        setConfirmingDeletion(false);
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Edit: ${post.title}`} />
            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            <h2 className="text-2xl font-semibold mb-6">Edit Berita</h2>
                            <form onSubmit={submit}>
                                <div>
                                    <InputLabel htmlFor="title" value="Judul" />
                                    <TextInput id="title" value={data.title} className="mt-1 block w-full" onChange={(e) => setData('title', e.target.value)} required />
                                    <InputError message={errors.title} className="mt-2" />
                                </div>
                                <div className="mt-4">
                                    <InputLabel htmlFor="image" value="Ganti Gambar (Opsional)" />
                                    {post.image && <img src={`/storage/${post.image}`} className="w-48 h-auto rounded-md my-2" />}
                                    <input type="file" className="mt-1 block w-full text-sm..." onChange={(e) => setData('image', e.target.files[0])} />
                                    <InputError message={errors.image} className="mt-2" />
                                </div>
                                <div className="mt-4">
                                    <InputLabel htmlFor="body" value="Isi Berita" />
                                    <textarea value={data.body} className="mt-1 block w-full border-gray-300..." onChange={(e) => setData('body', e.target.value)} rows="10" required></textarea>
                                    <InputError message={errors.body} className="mt-2" />
                                </div>
                                <div className="mt-4 flex items-center justify-between">
                                    <DangerButton
                                        type="button"
                                        onClick={confirmDeletion}
                                        disabled={processing}
                                    >
                                        Hapus Berita
                                    </DangerButton>

                                    <PrimaryButton disabled={processing}>
                                        Update Berita
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <Modal show={confirmingDeletion} onClose={closeModal}>
                <form onSubmit={deletePost} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900">
                        Apakah Anda yakin ingin menghapus berita ini?
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                        Setelah berita ini dihapus, semua datanya akan hilang secara permanen. Tindakan ini tidak dapat dibatalkan.
                    </p>
                    <div className="mt-6 flex justify-end">
                        <SecondaryButton onClick={closeModal}>
                            Batal
                        </SecondaryButton>
                        <DangerButton className="ms-3" disabled={processing}>
                            Hapus Berita
                        </DangerButton>
                    </div>
                </form>
            </Modal>

        </AuthenticatedLayout>
    );
}