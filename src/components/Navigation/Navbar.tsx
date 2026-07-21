import React from 'react';

interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

interface NavbarProps {
  brand?: string;
  items?: NavItem[];
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  brand = 'Brand', 
  items = [],
  className = '' 
}) => {
  return (
    <nav className={`bg-white shadow-md ${className}`}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold text-gray-800">{brand}</div>
          <div className="flex space-x-4">
            {items.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  item.active
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};
