import { Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={
                'inline-flex items-center border-b-2 px-1 pt-1 text-lg font-bold leading-5 transition duration-150 ease-in-out focus:outline-none ' +
                (active
                    ? 'border-blue-800 text-blue-600 focus:border-blue-800'
                    : 'border-transparent text-blue-900 hover:border-blue-900 hover:text-blue-700 focus:border-blue-900 focus:text-blue-700') +
                className
            }
        >
            {children}
        </Link>
    );
}
