// Local storage utilities for desktop app

const STORAGE_KEYS = {
  INVOICES: 'invoices',
  QUOTES: 'quotes',
  CONTACTS: 'contacts',
  ARTICLES: 'articles',
  SETTINGS: 'settings',
  PAYMENTS: 'payments'
};

export const storage = {
  // Get data
  get: (key) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  },

  // Set data
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Storage set error:', error);
      return false;
    }
  },

  // Remove data
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Storage remove error:', error);
      return false;
    }
  },

  // Clear all
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Storage clear error:', error);
      return false;
    }
  }
};

// Invoice operations
export const invoiceStorage = {
  getAll: () => storage.get(STORAGE_KEYS.INVOICES) || [],
  getById: (id) => {
    const invoices = invoiceStorage.getAll();
    return invoices.find(inv => inv.id === id);
  },
  save: (invoice) => {
    const invoices = invoiceStorage.getAll();
    const index = invoices.findIndex(inv => inv.id === invoice.id);
    if (index >= 0) {
      invoices[index] = invoice;
    } else {
      invoices.push(invoice);
    }
    return storage.set(STORAGE_KEYS.INVOICES, invoices);
  },
  delete: (id) => {
    const invoices = invoiceStorage.getAll();
    const filtered = invoices.filter(inv => inv.id !== id);
    return storage.set(STORAGE_KEYS.INVOICES, filtered);
  }
};

// Quote operations
export const quoteStorage = {
  getAll: () => storage.get(STORAGE_KEYS.QUOTES) || [],
  getById: (id) => {
    const quotes = quoteStorage.getAll();
    return quotes.find(q => q.id === id);
  },
  save: (quote) => {
    const quotes = quoteStorage.getAll();
    const index = quotes.findIndex(q => q.id === quote.id);
    if (index >= 0) {
      quotes[index] = quote;
    } else {
      quotes.push(quote);
    }
    return storage.set(STORAGE_KEYS.QUOTES, quotes);
  },
  delete: (id) => {
    const quotes = quoteStorage.getAll();
    const filtered = quotes.filter(q => q.id !== id);
    return storage.set(STORAGE_KEYS.QUOTES, filtered);
  }
};

// Contact operations
export const contactStorage = {
  getAll: () => storage.get(STORAGE_KEYS.CONTACTS) || [],
  getById: (id) => {
    const contacts = contactStorage.getAll();
    return contacts.find(c => c.id === id);
  },
  save: (contact) => {
    const contacts = contactStorage.getAll();
    const index = contacts.findIndex(c => c.id === contact.id);
    if (index >= 0) {
      contacts[index] = contact;
    } else {
      contacts.push(contact);
    }
    return storage.set(STORAGE_KEYS.CONTACTS, contacts);
  },
  delete: (id) => {
    const contacts = contactStorage.getAll();
    const filtered = contacts.filter(c => c.id !== id);
    return storage.set(STORAGE_KEYS.CONTACTS, filtered);
  }
};

// Article operations
export const articleStorage = {
  getAll: () => storage.get(STORAGE_KEYS.ARTICLES) || [],
  getById: (id) => {
    const articles = articleStorage.getAll();
    return articles.find(a => a.id === id);
  },
  save: (article) => {
    const articles = articleStorage.getAll();
    const index = articles.findIndex(a => a.id === article.id);
    if (index >= 0) {
      articles[index] = article;
    } else {
      articles.push(article);
    }
    return storage.set(STORAGE_KEYS.ARTICLES, articles);
  },
  delete: (id) => {
    const articles = articleStorage.getAll();
    const filtered = articles.filter(a => a.id !== id);
    return storage.set(STORAGE_KEYS.ARTICLES, filtered);
  }
};

// Settings operations
export const settingsStorage = {
  get: () => storage.get(STORAGE_KEYS.SETTINGS) || {
    companyName: '',
    address: '',
    phone: '',
    email: '',
    website: '',
    taxNumber: '',
    logo: '',
    currency: 'USD',
    taxRate: 10
  },
  save: (settings) => storage.set(STORAGE_KEYS.SETTINGS, settings)
};

export default {
  storage,
  invoiceStorage,
  quoteStorage,
  contactStorage,
  articleStorage,
  settingsStorage
};
