import React, { useState, useEffect } from 'react';
import { FileText, FileSpreadsheet, Users, Package, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { invoiceStorage, quoteStorage, contactStorage, articleStorage } from '../utils/storage';

const Dashboard = ({ onNavigate }) => {
  const [stats, setStats] = useState({
    totalInvoices: 0,
    openInvoices: 0,
    totalQuotes: 0,
    totalContacts: 0,
    totalArticles: 0,
    revenue: 0,
    overdueInvoices: 0
  });

  const [recentInvoices, setRecentInvoices] = useState([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    const invoices = invoiceStorage.getAll();
    const quotes = quoteStorage.getAll();
    const contacts = contactStorage.getAll();
    const articles = articleStorage.getAll();

    const openInvoices = invoices.filter(inv => inv.status === 'open').length;
    const overdueInvoices = invoices.filter(inv => {
      if (inv.status !== 'open') return false;
      const dueDate = new Date(inv.dueDate);
      return dueDate < new Date();
    }).length;

    const revenue = invoices
      .filter(inv => inv.status === 'paid')
      .reduce((sum, inv) => sum + inv.total, 0);

    setStats({
      totalInvoices: invoices.length,
      openInvoices,
      totalQuotes: quotes.length,
      totalContacts: contacts.length,
      totalArticles: articles.length,
      revenue,
      overdueInvoices
    });

    const recent = invoices
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
    setRecentInvoices(recent);
  };

  const statCards = [
    {
      title: 'Total Invoices',
      value: stats.totalInvoices,
      icon: FileText,
      color: 'bg-blue-500',
      action: () => onNavigate('invoices')
    },
    {
      title: 'Open Invoices',
      value: stats.openInvoices,
      icon: AlertCircle,
      color: 'bg-orange-500',
      action: () => onNavigate('invoices')
    },
    {
      title: 'Quotes',
      value: stats.totalQuotes,
      icon: FileSpreadsheet,
      color: 'bg-green-500',
      action: () => onNavigate('quotes')
    },
    {
      title: 'Contacts',
      value: stats.totalContacts,
      icon: Users,
      color: 'bg-purple-500',
      action: () => onNavigate('contacts')
    },
    {
      title: 'Articles',
      value: stats.totalArticles,
      icon: Package,
      color: 'bg-pink-500',
      action: () => onNavigate('articles')
    },
    {
      title: 'Revenue (Paid)',
      value: `$${stats.revenue.toFixed(2)}`,
      icon: TrendingUp,
      color: 'bg-emerald-500'
    }
  ];

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={index} 
              className={`cursor-pointer hover:shadow-lg transition-shadow ${stat.action ? 'hover:scale-105' : ''}`}
              onClick={stat.action}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Warnings */}
      {stats.overdueInvoices > 0 && (
        <Card className="mb-8 border-red-200 bg-red-50">
          <CardContent className="p-6">
            <div className="flex items-center space-x-3">
              <AlertCircle className="text-red-600" size={24} />
              <div>
                <h3 className="font-semibold text-red-900">Overdue Invoices</h3>
                <p className="text-sm text-red-700">
                  You have {stats.overdueInvoices} overdue invoice(s)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recent Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          {recentInvoices.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No invoices available</p>
          ) : (
            <div className="space-y-3">
              {recentInvoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="font-medium">{invoice.number}</p>
                    <p className="text-sm text-gray-600">
                      {new Date(invoice.date).toLocaleDateString('en-US')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${invoice.total?.toFixed(2) || '0.00'}</p>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        invoice.status === 'paid'
                          ? 'bg-green-100 text-green-800'
                          : invoice.status === 'open'
                          ? 'bg-orange-100 text-orange-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {invoice.status === 'paid' ? 'Paid' : invoice.status === 'open' ? 'Open' : 'Draft'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
