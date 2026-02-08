import React, { useState, useEffect } from 'react';
import { FileText, Users, Package, Settings, FileSpreadsheet, Home } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Invoices from './components/Invoices';
import Quotes from './components/Quotes';
import Contacts from './components/Contacts';
import Articles from './components/Articles';
import SettingsPage from './components/SettingsPage';
import { Toaster } from './components/ui/toaster';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const navigation = [
    { id: 'dashboard', name: 'Dashboard', icon: Home },
    { id: 'invoices', name: 'Invoices', icon: FileText },
    { id: 'quotes', name: 'Quotes', icon: FileSpreadsheet },
    { id: 'contacts', name: 'Contacts', icon: Users },
    { id: 'articles', name: 'Articles', icon: Package },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'invoices':
        return <Invoices />;
      case 'quotes':
        return <Quotes />;
      case 'contacts':
        return <Contacts />;
      case 'articles':
        return <Articles />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-blue-900 text-white flex flex-col">
        <div className="p-6 border-b border-blue-800">
          <h1 className="text-xl font-bold">Prime Invoicing</h1>
          <p className="text-sm text-blue-200">Business Software</p>
        </div>
        <nav className="flex-1 p-4">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                  currentPage === item.id
                    ? 'bg-blue-800 text-white'
                    : 'text-blue-100 hover:bg-blue-800/50'
                }`}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-blue-800 text-xs text-blue-200">
          <p>Version 1.0.0</p>
          <p>Swiss Made Software</p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        {renderPage()}
      </div>

      <Toaster />
    </div>
  );
}

export default App;
