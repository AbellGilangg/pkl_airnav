import { useState, useEffect } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage, router } from '@inertiajs/react'; 

// Komponen Slideshow "Videotron"
function Videotron({ posts }) {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (posts.length <= 1) return; // Slideshow tidak perlu jika berita hanya 1 atau 0

        const timer = setInterval(() => {
            setCurrentSlide(prevSlide => (prevSlide + 1) % posts.length);
        }, 3000); // Transisi setiap 3 detik

        return () => clearInterval(timer); // Membersihkan timer saat komponen hilang
    }, [posts.length]);

    if (posts.length === 0) {
        return (
            <div className="bg-white text-center py-20 my-8 rounded-lg shadow-sm">
                <p className="text-gray-500">Tambahkan informasi untuk ditampilkan di sini.</p>
            </div>
        );
    }
    
    return (
         <div className="relative h-[60vh] w-full overflow-hidden rounded-lg shadow-lg">
            {posts.map((post, index) => (
                <Link 
                    href={route('posts.show', post.id)} 
                    key={post.id} 
                    // --- PERBAIKAN UTAMA ADA DI BARIS DI BAWAH INI ---
                    className={`block w-full h-full ${index !== currentSlide ? 'pointer-events-none' : ''}`}
                >
                    <div
                        className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000 ease-in-out"
                        style={{
                            backgroundImage: `url(${post.image ? '/storage/' + post.image : '/build/assets/images/airnavbg.png'})`,
                            opacity: index === currentSlide ? 1 : 0,
                        }}
                    >
                        <div className="absolute inset-0 bg-black bg-opacity-60 flex items-end p-8 md:p-12">
                            <div className="text-white">
                                <p className="text-sm font-semibold text-red-400 mb-1">TERBARU</p>
                                <h2 className="text-3xl md:text-5xl font-bold leading-tight">{post.title}</h2>
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}

export default function Index({ latestPosts, allPosts, filters }) {
    const { auth } = usePage().props;

    const [dateRange, setDateRange] = useState({
        start_date: filters.start_date || '',
        end_date: filters.end_date || '',
    });

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setDateRange(prev => ({ ...prev, [name]: value }));
    };

    const applyFilter = () => {
        router.get(route('posts.index'), dateRange, {
            preserveState: true,
            replace: true,
        });
    };
    
    return (
        <AuthenticatedLayout>
            <Head title="News" />

            <div className="my-8 mx-auto py-2 px-4 md:px-8 lg:max-w-7xl">
                <Videotron posts={latestPosts} />

                <div className="mt-12">
                   <div className="flex justify-between items-center mb-6">
                        <h2 className='font-semibold text-xl md:text-2xl text-gray-800 border-b-2 border-red-600 pb-2 inline-block'>
                            SEMUA BERITA
                        </h2>
                        
                        {auth.user.role === 'admin' && (
                            // --- PERBAIKAN UTAMA ADA DI BARIS DI BAWAH INI ---
                            <div className="flex items-center flex-wrap justify-end gap-x-2 md:gap-x-4 gap-y-2">
                                <input 
                                    type="date" 
                                    name="start_date"
                                    value={dateRange.start_date}
                                    onChange={handleFilterChange}
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm text-sm"
                                />
                                <span className="text-gray-500 hidden sm:inline">-</span>
                                <input 
                                    type="date" 
                                    name="end_date"
                                    value={dateRange.end_date}
                                    onChange={handleFilterChange}
                                    className="border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 rounded-md shadow-sm text-sm"
                                />
                                <button onClick={applyFilter} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-gray-600 transition duration-300 text-sm">
                                    Filter
                                </button>
                                <Link href={route('posts.create')} className="bg-blue-800 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700 transition duration-300 text-sm">
                                    +
                                </Link>
                            </div>
                        )}
                   </div>
                    
                    {/* ... Sisa kode tidak berubah ... */}
                    {allPosts.data.length > 0 ? (
                        <div className="space-y-8">
                            {allPosts.data.map(post => (
                                <Link href={route('posts.show', post.id)} key={post.id} className="block">
                                    <div className="flex flex-col md:flex-row gap-6 items-center bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <div className="w-full md:w-1/3 h-48 flex-shrink-0">
                                            <img src={post.image ? '/storage/' + post.image : 'https://via.placeholder.com/400x250/E2E8F0/94A3B8?text=No+Image'} alt={post.title} className="w-full h-full object-cover rounded-md" />
                                        </div>
                                        <div className="flex-grow self-start md:self-center">
                                            <p className="text-sm font-semibold text-red-600 mb-2">Regional</p>
                                            <h3 className="text-xl md:text-2xl font-bold text-gray-900 hover:text-blue-700 transition-colors leading-tight">
                                                {post.title}
                                            </h3>
                                           <p className="text-sm text-gray-500 mt-3">
                                                {new Date(post.created_at).toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10 bg-white rounded-lg shadow-sm">
                            <p className="text-gray-500">Belum ada informasi/berita.</p>
                        </div>
                    )}

                    <div className="mt-8 flex justify-center space-x-2">
                        {allPosts.links.map((link, index) => (
                           <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-4 py-2 rounded-md text-sm ${link.active ? 'bg-blue-800 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'} ${!link.url ? 'text-gray-400 cursor-not-allowed' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                                as={!link.url ? 'span' : 'a'}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}