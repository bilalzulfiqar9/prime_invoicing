import React, { useState, useEffect } from 'react';
import { Plus, Eye, Trash2, Download, FileText } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { quoteStorage, contactStorage, articleStorage, settingsStorage, invoiceStorage } from '../utils/storage';
import { generateQuotePDF, downloadPDF } from '../utils/pdfGenerator';

const Quotes = () => {
  const [quotes, setQuotes] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [articles, setArticles] = useState([]);
  const [filteredQuotes, setFilteredQuotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingQuote, setEditingQuote] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    number: '',
    date: new Date().toISOString().split('T')[0],
    validUntil: '',
    contactId: '',
    items: [{ description: '', quantity: 1, price: 0, taxRate: 7.7 }],
    notes: '',
    status: 'draft'
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterQuotes();
  }, [quotes, searchTerm]);

  const loadData = () => {
    const loadedQuotes = quoteStorage.getAll();
    const loadedContacts = contactStorage.getAll();
    const loadedArticles = articleStorage.getAll();
    setQuotes(loadedQuotes);
    setContacts(loadedContacts);
    setArticles(loadedArticles);
  };

  const filterQuotes = () => {
    let filtered = [...quotes];

    if (searchTerm) {
      filtered = filtered.filter(quote =>
        quote.number.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    setFilteredQuotes(filtered);
  };

  const generateQuoteNumber = () => {
    const year = new Date().getFullYear();
    const count = quotes.length + 1;
    return `OFF-${year}-${String(count).padStart(4, '0')}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subtotal = formData.items.reduce((sum, item) => 
      sum + (item.quantity * item.price), 0
    );
    const tax = formData.items.reduce((sum, item) => {
      const itemTotal = item.quantity * item.price;
      return sum + (itemTotal * item.taxRate / 100);
    }, 0);
    const total = subtotal + tax;

    const quoteData = {
      ...formData,
      id: editingQuote?.id || `quote_${Date.now()}`,
      number: formData.number || generateQuoteNumber(),
      subtotal,
      tax,
      total,
      createdAt: editingQuote?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    quoteStorage.save(quoteData);
    loadData();
    resetForm();
    setIsDialogOpen(false);

    toast({
      title: editingQuote ? 'Offerte aktualisiert' : 'Offerte erstellt',
      description: `Offerte ${quoteData.number} wurde gespeichert.`
    });
  };

  const handleEdit = (quote) => {
    setEditingQuote(quote);
    setFormData(quote);
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Möchten Sie diese Offerte wirklich löschen?')) {
      quoteStorage.delete(id);
      loadData();
      toast({
        title: 'Offerte gelöscht',
        description: 'Die Offerte wurde erfolgreich gelöscht.'
      });
    }
  };

  const convertToInvoice = (quote) => {
    const year = new Date().getFullYear();
    const invoices = invoiceStorage.getAll();
    const count = invoices.length + 1;
    const invoiceNumber = `RE-${year}-${String(count).padStart(4, '0')}`;

    const invoiceData = {
      ...quote,
      id: `inv_${Date.now()}`,
      number: invoiceNumber,
      date: new Date().toISOString().split('T')[0],
      dueDate: '',
      status: 'open',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    delete invoiceData.validUntil;

    invoiceStorage.save(invoiceData);

    toast({
      title: 'Rechnung erstellt',
      description: `Rechnung ${invoiceNumber} wurde aus der Offerte erstellt.`
    });
  };

  const handleDownloadPDF = (quote) => {
    const settings = settingsStorage.get();
    const contact = contacts.find(c => c.id === quote.contactId);
    const doc = generateQuotePDF(quote, settings, contact);
    downloadPDF(doc, `Offerte_${quote.number}.pdf`);
  };

  const resetForm = () => {
    setFormData({
      number: '',
      date: new Date().toISOString().split('T')[0],
      validUntil: '',
      contactId: '',
      items: [{ description: '', quantity: 1, price: 0, taxRate: 7.7 }],
      notes: '',
      status: 'draft'
    });
    setEditingQuote(null);
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { description: '', quantity: 1, price: 0, taxRate: 7.7 }]
    });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const addArticleToQuote = (articleId) => {
    const article = articles.find(a => a.id === articleId);
    if (article) {
      setFormData({
        ...formData,
        items: [...formData.items, {
          description: article.name,
          quantity: 1,
          price: article.price,
          taxRate: article.taxRate || 7.7
        }]
      });
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Offerten</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="mr-2" size={20} />
              Neue Offerte
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingQuote ? 'Offerte bearbeiten' : 'Neue Offerte erstellen'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Offertennummer</Label>
                  <Input
                    value={formData.number}
                    onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                    placeholder="Automatisch generiert"
                  />
                </div>
                <div>
                  <Label>Status</Label>
                  <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Entwurf</SelectItem>
                      <SelectItem value="sent">Gesendet</SelectItem>
                      <SelectItem value="accepted">Akzeptiert</SelectItem>
                      <SelectItem value="rejected">Abgelehnt</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Datum</Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Gültig bis</Label>
                  <Input
                    type="date"
                    value={formData.validUntil}
                    onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label>Kunde</Label>
                <Select value={formData.contactId} onValueChange={(value) => setFormData({ ...formData, contactId: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Kunde auswählen" />
                  </SelectTrigger>
                  <SelectContent>
                    {contacts.map((contact) => (
                      <SelectItem key={contact.id} value={contact.id}>
                        {contact.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <Label>Positionen</Label>
                  <Button type="button" size="sm" onClick={addItem}>
                    <Plus size={16} /> Position hinzufügen
                  </Button>
                </div>

                {articles.length > 0 && (
                  <div className="mb-3">
                    <Label className="text-xs">Schnell hinzufügen:</Label>
                    <Select onValueChange={addArticleToQuote}>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Artikel auswählen" />
                      </SelectTrigger>
                      <SelectContent>
                        {articles.map((article) => (
                          <SelectItem key={article.id} value={article.id}>
                            {article.name} - CHF {article.price}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  {formData.items.map((item, index) => (
                    <div key={index} className="flex gap-2 items-end">
                      <div className="flex-1">
                        <Label className="text-xs">Beschreibung</Label>
                        <Input
                          value={item.description}
                          onChange={(e) => updateItem(index, 'description', e.target.value)}
                          required
                        />
                      </div>
                      <div className="w-20">
                        <Label className="text-xs">Menge</Label>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value))}
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                      <div className="w-28">
                        <Label className="text-xs">Preis</Label>
                        <Input
                          type="number"
                          value={item.price}
                          onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value))}
                          min="0"
                          step="0.01"
                          required
                        />
                      </div>
                      <div className="w-24">
                        <Label className="text-xs">MWST %</Label>
                        <Input
                          type="number"
                          value={item.taxRate}
                          onChange={(e) => updateItem(index, 'taxRate', parseFloat(e.target.value))}
                          min="0"
                          step="0.1"
                          required
                        />
                      </div>
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        onClick={() => removeItem(index)}
                        disabled={formData.items.length === 1}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label>Bemerkungen</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Abbrechen
                </Button>
                <Button type="submit" className="bg-green-600 hover:bg-green-700">
                  {editingQuote ? 'Aktualisieren' : 'Erstellen'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <Input
            placeholder="Offerte suchen..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </CardContent>
      </Card>

      {/* Quotes List */}
      <Card>
        <CardHeader>
          <CardTitle>Alle Offerten ({filteredQuotes.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {filteredQuotes.length === 0 ? (
            <p className="text-center text-gray-500 py-8">Keine Offerten gefunden</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nummer</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Datum</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kunde</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Aktionen</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredQuotes.map((quote) => {
                    const contact = contacts.find(c => c.id === quote.contactId);
                    return (
                      <tr key={quote.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium">{quote.number}</td>
                        <td className="px-4 py-3">
                          {new Date(quote.date).toLocaleDateString('de-CH')}
                        </td>
                        <td className="px-4 py-3">{contact?.name || '-'}</td>
                        <td className="px-4 py-3 font-semibold">CHF {quote.total?.toFixed(2)}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-1 text-xs rounded-full ${
                              quote.status === 'accepted'
                                ? 'bg-green-100 text-green-800'
                                : quote.status === 'sent'
                                ? 'bg-blue-100 text-blue-800'
                                : quote.status === 'rejected'
                                ? 'bg-red-100 text-red-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            {quote.status === 'accepted'
                              ? 'Akzeptiert'
                              : quote.status === 'sent'
                              ? 'Gesendet'
                              : quote.status === 'rejected'
                              ? 'Abgelehnt'
                              : 'Entwurf'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex justify-end space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleEdit(quote)}
                            >
                              <Eye size={16} />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDownloadPDF(quote)}
                            >
                              <Download size={16} />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => convertToInvoice(quote)}
                              title="In Rechnung umwandeln"
                            >
                              <FileText size={16} />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDelete(quote.id)}
                            >
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Quotes;
