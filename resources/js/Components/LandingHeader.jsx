import { Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

export default function LandingHeader({ canLogin, canRegister }) {
    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/">
                            <ApplicationLogo className="block h-9 w-auto" />
                        </Link>
                    </div>
                    <div className="flex items-center space-x-6">
                        {canLogin && (
                            <>
                                <Link href={route('login')} className="text-sm font-medium text-gray-600 hover:text-blue-800 transition-colors">
                                    Log in
                                </Link>
                                {canRegister && (
                                    <Link href={route('register')} className="hidden sm:inline-block bg-blue-800 text-white font-bold py-2 px-4 rounded-lg shadow-sm hover:bg-blue-700 transition">
                                        Register
                                    </Link>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}