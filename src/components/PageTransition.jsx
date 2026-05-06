import { Outlet, useLocation } from 'react-router-dom';
import './PageTransition.css';

/**
 * Remounts outlet when the pathname changes so route-level enter animation can run.
 */
export default function PageTransition() {
    const { pathname } = useLocation();
    return (
        <div key={pathname} className="page-transition">
            <Outlet />
        </div>
    );
}
