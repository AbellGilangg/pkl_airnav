// resources/js/Pages/Posts/Show.jsx
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Show({ post }) {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title={post.title} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                        {post.image && (
                            <img src={`/storage/${post.image}`} alt={post.title} className="w-full h-96 object-cover" />
                        )}
                        <div className="p-6 md:p-8">
                            <div className="flex justify-between items-start">
                                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                                    {post.title}
                                </h1>
                                {auth.user.role === 'admin' && (
                                    <Link href={route('posts.edit', post.id)} className="flex-shrink-0 ml-4 bg-yellow-500 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-yellow-400 transition duration-300">
                                        Edit
                                    </Link>
                                )}
                            </div>
                            <p className="text-sm text-gray-500 mt-4">
                                Dipublikasikan pada: {new Date(post.created_at).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })} WIB
                            </p>
                            <div className="mt-6 text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
                                {post.body}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}