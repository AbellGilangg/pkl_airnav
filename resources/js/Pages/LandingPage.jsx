import { useEffect, useState, useRef } from 'react';
import { Head } from '@inertiajs/react';
import LandingHeader from '@/Components/LandingHeader';
import LandingFooter from '@/Components/LandingFooter';

function useOnScreen(options) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, options);

        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [ref, options]);

    return [ref, isVisible];
}

function CountUp({ end, duration = 2 }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const [refObserver, isVisible] = useOnScreen({ threshold: 0.1 });

    useEffect(() => {
        if (isVisible) {
            let start = 0;
            const endValue = parseInt(end, 10);
            if (start === endValue) return;

            let startTime = null;
            const step = (timestamp) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
                setCount(Math.floor(progress * endValue));
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
    }, [end, duration, isVisible]);

    return <span ref={refObserver}>{count.toLocaleString('id-ID')}</span>;
}

export default function LandingPage({ canLogin, canRegister }) {
    const statsData = [
        { value: 150, label: 'Personel Navigasi' },
        { value: 75, label: 'Teknisi Ahli' },
        { value: 24, label: 'Jam Layanan Penuh' },
    ];
    
    return (
        <>
            <Head title="Welcome to AirNav Denpasar" />
            <div className="bg-white text-gray-800">
                <LandingHeader canLogin={canLogin} canRegister={canRegister} />
                
                <main>
                    <section 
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
                    </section>
                    
                    <section className="relative h-[70vh] w-full flex items-center bg-gray-900 overflow-hidden">
                        <div className="absolute inset-0 w-full h-full bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/build/assets/images/viewdaritower.jpg')` }}></div>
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
                    </section>

                    <section className="py-16 md:py-24 bg-gray-50">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                                {statsData.map(stat => (
                                    <div key={stat.label}>
                                        <p className="text-4xl md:text-6xl font-bold text-blue-800">
                                            <CountUp end={stat.value} />+
                                        </p>
                                        <p className="mt-2 text-lg text-gray-600">{stat.label}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="py-16 md:py-24">
                        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Hubungi Kami</h2>
                            <p className="mt-4 text-lg text-gray-600">
                                Punya pertanyaan atau butuh informasi lebih lanjut? Tim kami siap membantu Anda.
                            </p>
                            <div className="mt-8">
                                <a href="mailto:info.dps@airnavindonesia.co.id" className="inline-block bg-blue-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-blue-700 transition transform hover:-translate-y-1">
                                    Kirim Email
                                </a>
                            </div>
                        </div>
                    </section>

                </main>

                <LandingFooter />
            </div>
        </>
    );
}