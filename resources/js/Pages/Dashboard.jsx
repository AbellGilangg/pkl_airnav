import { useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, usePage } from '@inertiajs/react';

function UpcomingMeetings({ meetings }) {
    const [currentMonthIndex, setCurrentMonthIndex] = useState(new Date().getMonth());

    const meetingsByMonth = useMemo(() => {
        const groups = {};
        meetings.forEach(meeting => {
            const month = new Date(meeting.start_time).getMonth();
            if (!groups[month]) {
                groups[month] = [];
            }
            groups[month].push(meeting);
        });
        return groups;
    }, [meetings]);

    const availableMonths = Object.keys(meetingsByMonth).map(Number).sort((a,b) => a-b);
    
    const activeMonth = availableMonths.includes(currentMonthIndex) 
        ? currentMonthIndex 
        : availableMonths[0] || new Date().getMonth();

    const monthName = new Date(new Date().setMonth(activeMonth)).toLocaleString('id-ID', { month: 'long', year: 'numeric' });
    const meetingsForActiveMonth = meetingsByMonth[activeMonth] || [];

    const goToPreviousMonth = () => {
        const currentIndex = availableMonths.indexOf(activeMonth);
        if (currentIndex > 0) {
            setCurrentMonthIndex(availableMonths[currentIndex - 1]);
        }
    };

    const goToNextMonth = () => {
        const currentIndex = availableMonths.indexOf(activeMonth);
        if (currentIndex < availableMonths.length - 1) {
            setCurrentMonthIndex(availableMonths[currentIndex + 1]);
        }
    };
    
    const formatMeetingTime = (start) => {
        const date = new Date(start);
        const day = date.toLocaleDateString('id-ID', { day: '2-digit' });
        const dayName = date.toLocaleDateString('id-ID', { weekday: 'long' });
        const time = date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Makassar' });
        return { day, dayName, time };
    };

    return (
        <div className="bg-white p-6 md:p-8 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <button onClick={goToPreviousMonth} className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50" disabled={availableMonths.indexOf(activeMonth) === 0}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <h3 className="font-bold text-xl md:text-2xl text-gray-800 text-center">{monthName}</h3>
                <button onClick={goToNextMonth} className="p-2 rounded-full hover:bg-gray-100 disabled:opacity-50" disabled={availableMonths.indexOf(activeMonth) === availableMonths.length - 1}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
            <div className="space-y-4">
                {meetingsForActiveMonth.length > 0 ? meetingsForActiveMonth.map(meeting => {
                    const { day, dayName, time } = formatMeetingTime(meeting.start_time);
                    return (
                        <div key={meeting.id} className="flex items-center gap-x-4 p-3 border-b">
                            <div className="text-center w-16 flex-shrink-0">
                                <p className="text-3xl font-bold text-blue-800">{day}</p>
                                <p className="text-sm text-gray-500">{dayName}</p>
                            </div>
                            <div className="border-l-2 pl-4">
                                <p className="font-semibold text-gray-900">{meeting.title}</p>
                                <p className="text-sm text-gray-600">{time} WITA di {meeting.location}</p>
                            </div>
                        </div>
                    );
                }) : <p className="text-center text-gray-500 py-8">Tidak ada jadwal rapat di bulan ini.</p>}
            </div>
        </div>
    );
}

export default function Dashboard({ posts, upcomingMeetings }) {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            
            <div 
                className="relative bg-cover bg-center h-screen flex items-center justify-center text-white" 
                style={{ backgroundImage: `url('/build/assets/images/airnavbg.png')` }}
            >
                <div className="absolute inset-0 bg-black opacity-50"></div>
                <div className="relative z-10 text-center px-4">
                    <h2 className="text-2xl md:text-4xl font-medium leading-tight tracking-wide">
                        Welcome to AirNav Denpasar
                    </h2>
                    <h1 className="mt-4 text-4xl md:text-5xl font-semibold">
                        World-Class Air Navigation Service Provider
                    </h1>
                </div>
            </div>

            <div className="w-full">
                 <div className="relative h-[70vh] w-full flex items-center bg-gray-800 overflow-hidden">
                    <div className="absolute inset-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('/build/assets/images/viewdaritower.jpg')` }}></div>
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black via-black/70 to-transparent"></div>
                    <div className="relative z-10 max-w-7xl mx-auto px-8 w-full flex flex-col md:flex-row items-center text-white">
                        <div className="w-full md:w-[30%] text-center md:text-left">
                            <h2 className="text-4xl md:text-6xl font-bold">About Us</h2>
                        </div>
                        <div className="w-full md:w-[70%] mt-4 md:mt-0 md:pl-8">
                            <p className="text-base md:text-lg font-light leading-relaxed">
                                AirNav Indonesia Cabang Denpasar merupakan bagian integral dari penyedia layanan navigasi penerbangan kelas dunia. Kami berkomitmen untuk memastikan keselamatan, efisiensi, dan keteraturan lalu lintas udara di salah satu ruang udara tersibuk di Indonesia. Dengan teknologi mutakhir dan personel yang berdedikasi tinggi, kami bangga dapat melayani penerbangan domestik dan internasional dengan standar tertinggi.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="my-12 md:my-16 mx-auto px-4 md:px-8 max-w-7xl space-y-12 md:space-y-16">
                <div id="news-events">
                    <div className='flex flex-col md:flex-row justify-between md:items-center gap-y-4 mb-6'>
                        <h2 className='font-semibold text-2xl md:text-3xl text-gray-800 border-b-2 border-red-600 pb-2 self-start'>NEWS & EVENTS</h2>
                        {auth.user.role === 'admin' && (
                            <Link href={route('posts.create')} className='bg-blue-800 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700 transition self-end md:self-center'>
                                + Tambah Berita
                            </Link>
                        )}
                    </div>
                    {posts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {posts.slice(0, 3).map(post => (
                                <Link href={route('posts.show', post.id)} key={post.id} className="block group">
                                    <div className="bg-white rounded-lg shadow-md overflow-hidden transform group-hover:-translate-y-1 transition-transform duration-300">
                                        <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${post.image ? '/storage/' + post.image : ''})`, backgroundColor: '#e2e8f0' }}></div>
                                        <div className="p-4">
                                            <p className="text-sm text-gray-500">{new Date(post.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                            <h3 className="font-bold text-lg text-gray-900 mt-1 line-clamp-2 group-hover:text-blue-800 transition-colors">{post.title}</h3>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className='bg-white text-center py-20 rounded-lg shadow-sm'>
                            <p className='text-gray-500'>Belum ada informasi/berita.</p>
                        </div>
                    )}
                </div>

                <div id="upcoming-meetings">
                    <h2 className='font-semibold text-2xl md:text-3xl text-gray-800 border-b-2 border-red-600 pb-2 inline-block mb-6'>RAPAT MENDATANG</h2>
                    <UpcomingMeetings meetings={upcomingMeetings} />
                </div>

            </div>
        </AuthenticatedLayout>
    );
}