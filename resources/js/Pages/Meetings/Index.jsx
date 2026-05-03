import { useState, useMemo } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, Link, usePage } from '@inertiajs/react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import id from 'date-fns/locale/id';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = { 'id': id };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

const CustomToolbar = (toolbar) => {
    const goToBack = () => toolbar.onNavigate('PREV');
    const goToNext = () => toolbar.onNavigate('NEXT');
    return (
        <div className="rbc-toolbar p-2 flex justify-between items-center">
            <button type="button" onClick={goToBack} className="px-2 sm:px-3 py-1 text-base sm:text-lg font-bold">‹</button>
            <span className="rbc-toolbar-label font-bold text-lg sm:text-xl text-center">{toolbar.label}</span>
            <button type="button" onClick={goToNext} className="px-2 sm:px-3 py-1 text-base sm:text-lg font-bold">›</button>
        </div>
    );
};

// --- PERUBAHAN UTAMA DI DALAM KOMPONEN INI ---
function MeetingItem({ meeting }) {
    const statusStyles = {
        'Belum Berlangsung': 'bg-yellow-100 text-yellow-800',
        'Sedang Berlangsung': 'bg-green-100 text-green-800',
        'Telah Berlangsung': 'bg-blue-100 text-blue-800',
    };

    // 1. Tentukan opsi format dengan Timezone yang benar (WITA = Asia/Makassar)
    const dateOptions = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'Asia/Makassar', // WITA / UTC+8
    };
    const timeOptions = {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Makassar', // WITA / UTC+8
        hour12: false, // Gunakan format 24 jam
    };

    // 2. Buat objek tanggal dari string ISO yang dikirim server
    const startDate = new Date(meeting.start);
    const endDate = new Date(meeting.end);

    // 3. Format tanggal dan waktu sesuai opsi
    // Ganti titik dengan titik dua karena beberapa browser menghasilkan format "18.00"
    const formattedDate = startDate.toLocaleDateString('id-ID', dateOptions);
    const formattedStartTime = startDate.toLocaleTimeString('id-ID', timeOptions).replace(/\./g, ':');
    const formattedEndTime = endDate.toLocaleTimeString('id-ID', timeOptions).replace(/\./g, ':');

    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-800 space-y-2">
            <div>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusStyles[meeting.status]}`}>
                    {meeting.status}
                </span>
            </div>
            <h3 className="font-bold text-lg text-gray-900">{meeting.title}</h3>
            <p className="text-sm text-gray-600 font-semibold capitalize">
                Offline @ {meeting.location}
            </p>
            {/* 4. Tampilkan tanggal dan rentang waktu yang sudah diformat */}
            <p className="text-sm text-gray-500">
                {formattedDate}
            </p>
            <p className="text-sm text-gray-500 font-medium">
                Pukul: {formattedStartTime} - {formattedEndTime} WITA
            </p>
            {meeting.link && (
                 <a href={meeting.link} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline break-all">
                    {meeting.link}
                </a>
            )}
            <p className="text-sm text-gray-600 pt-1 line-clamp-2">{meeting.description}</p>
        </div>
    );
}
// --- AKHIR DARI PERUBAHAN ---

export default function Index({ meetings, filters }) {
    const { auth } = usePage().props;
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [statusFilter, setStatusFilter] = useState([]);
    const [dateRangeFilter, setDateRangeFilter] = useState({
        start_date_filter: filters.start_date_filter || '',
        end_date_filter: filters.end_date_filter || '',
    });
    
    const events = useMemo(() => meetings.map(m => ({
        ...m,
        start: new Date(m.start),
        end: new Date(m.end),
    })), [meetings]);

    const dayPropGetter = (date) => {
        if (selectedDate && new Date(date).toDateString() === new Date(selectedDate).toDateString()) {
            return { className: 'rbc-custom-selected' };
        }
        return {};
    };

    const handleFilterChange = (e) => {
        setDateRangeFilter(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const applyDateRangeFilter = () => {
        router.get(route('meetings.index'), dateRangeFilter, { preserveState: true, replace: true });
    };

    const handleSelectSlot = (slotInfo) => {
        if (selectedDate && new Date(slotInfo.start).toDateString() === new Date(selectedDate).toDateString()) {
            setSelectedDate(null);
        } else {
            setSelectedDate(slotInfo.start);
            setStatusFilter([]);
        }
    };

    const handleFilterClick = (status) => {
        setSelectedDate(null);
        setStatusFilter(prev =>
            prev.includes(status) ? prev.filter(s => s !== status) : [status]
        );
    };

    const filteredMeetings = useMemo(() => {
        if (selectedDate) {
            return events.filter(m => m.start.toDateString() === new Date(selectedDate).toDateString());
        }
        if (statusFilter.length > 0) {
            return events.filter(m => statusFilter.includes(m.status));
        }
        return events.filter(m => m.start.toDateString() === new Date().toDateString());
    }, [events, selectedDate, statusFilter]);

    return (
        <AuthenticatedLayout>
            <Head title="Jadwal Rapat" />
            <div className="my-8 mx-auto py-2 px-4 md:px-8 lg:max-w-7xl">
                {auth.user.role === 'admin' && (
                    <div className="mb-6 bg-white p-4 rounded-lg shadow-md flex items-center gap-x-4">
                        <Link href={route('meetings.create')} className="bg-blue-800 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700 transition">
                            + Tambah Jadwal
                        </Link>
                        <Link href={route('meetings.manage')} className="bg-gray-700 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-gray-600 transition">
                            Kelola Jadwal
                        </Link>
                    </div>
                )}
                <div className="flex flex-col md:flex-row gap-8">
                     <div className="w-full md:w-2/3 bg-white p-4 rounded-lg shadow-md h-[550px] md:h-[85vh]">
                        <Calendar
                            localizer={localizer}
                            events={events}
                            startAccessor="start"
                            endAccessor="end"
                            style={{ height: '100%' }}
                            selectable
                            onSelectSlot={handleSelectSlot}
                            components={{ toolbar: CustomToolbar }}
                            dayPropGetter={dayPropGetter}
                            onDrillDown={() => {}}
                        />
                    </div>
                    <div className="w-full md:w-1/3">
                        <div className="bg-white p-4 rounded-lg shadow-md">
                            <h2 className="font-semibold text-xl text-gray-800 border-b-2 border-red-600 pb-2 mb-4 inline-block">RAPAT</h2>
                            <div className="flex flex-wrap gap-2 mb-4">
                                <button onClick={() => handleFilterClick('Belum Berlangsung')} className={`px-3 py-1 text-sm rounded-full transition-colors ${statusFilter.includes('Belum Berlangsung') ? 'bg-yellow-500 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-yellow-200'}`}>Belum Berlangsung</button>
                                <button onClick={() => handleFilterClick('Sedang Berlangsung')} className={`px-3 py-1 text-sm rounded-full transition-colors ${statusFilter.includes('Sedang Berlangsung') ? 'bg-green-500 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-green-200'}`}>Sedang Berlangsung</button>
                                <button onClick={() => handleFilterClick('Telah Berlangsung')} className={`px-3 py-1 text-sm rounded-full transition-colors ${statusFilter.includes('Telah Berlangsung') ? 'bg-blue-500 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-blue-200'}`}>Telah Berlangsung</button>
                            </div>
                            <div className="space-y-4 h-[68vh] overflow-y-auto pr-2">
                               {filteredMeetings.length > 0 ? (
                                    filteredMeetings.map(meeting => <MeetingItem key={meeting.id} meeting={meeting} />)
                                ) : (
                                    <p className="text-center text-gray-500 pt-10">
                                        {selectedDate ? `Tidak ada rapat di tanggal ${new Date(selectedDate).toLocaleDateString('id-ID')}` : 'Tidak ada rapat yang sesuai.'}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}