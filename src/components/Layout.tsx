import { Link, useLocation } from 'react-router-dom';
import { Home, List, Info } from 'lucide-react';
import { tripConfig } from '../data/config';

interface LayoutProps {
  children: React.ReactNode;
}

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/itinerary', label: 'Itinerary', icon: List },
  { path: '/info', label: 'Info', icon: Info },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-linen-50 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-linen-50/95 backdrop-blur-sm border-b border-linen-200">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link to="/" className="group">
              <h1 className="text-lg font-medium text-quiet-800 group-hover:text-quiet-900 transition-colors">
                {tripConfig.name}
              </h1>
              <p className="text-xs text-quiet-500">
                Dec 14, 2025 – Jan 1, 2026
              </p>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map(({ path, label, icon: Icon }) => {
                const isActive = location.pathname === path;
                return (
                  <Link
                    key={path}
                    to={path}
                    className={`
                      flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
                      transition-colors duration-200
                      ${isActive
                        ? 'bg-linen-200 text-quiet-800'
                        : 'text-quiet-600 hover:bg-linen-100 hover:text-quiet-700'
                      }
                    `}
                  >
                    <Icon size={16} />
                    {label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-linen-50/95 backdrop-blur-sm border-t border-linen-200 z-40">
        <div className="flex items-center justify-around py-2">
          {navItems.map(({ path, label, icon: Icon }) => {
            const isActive = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`
                  flex flex-col items-center gap-0.5 px-4 py-2 rounded-lg
                  transition-colors duration-200
                  ${isActive
                    ? 'text-quiet-800'
                    : 'text-quiet-500 hover:text-quiet-700'
                  }
                `}
              >
                <Icon size={20} />
                <span className="text-xs font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Spacer for mobile bottom nav */}
      <div className="md:hidden h-16" />
    </div>
  );
};

export default Layout;
