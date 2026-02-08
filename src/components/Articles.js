import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Package } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useToast } from '../hooks/use-toast';
import { articleStorage } from '../utils/storage';

const Articles = () => {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    articleNumber: '',
    name: '',
    description: '',
    price: 0,
    unit: 'Stück',
    taxRate: 7.7,
    category: '',
    stock: 0
  });

  useEffect(() => {
    loadArticles();
  }, []);

  useEffect(() => {
    filterArticles();
  }, [articles, searchTerm]);

  const loadArticles = () => {
    const loadedArticles = articleStorage.getAll();
    setArticles(loadedArticles);
  };

  const filterArticles = () => {
    let filtered = [...articles];

    if (searchTerm) {
      filtered = filtered.filter(article =>
        article.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.articleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.description?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    filtered.sort((a, b) => a.name.localeCompare(b.name));
    setFilteredArticles(filtered);
  };

  const generateArticleNumber = () => {
    const count = articles.length + 1;
    return `ART-${String(count).padStart(5, '0')}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const articleData = {
      ...formData,
      id: editingArticle?.id || `article_${Date.now()}`,
      articleNumber: formData.articleNumber || generateArticleNumber(),
      createdAt: editingArticle?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    articleStorage.save(articleData);
    loadArticles();
    resetForm();
    setIsDialogOpen(false);

    toast({
      title: editingArticle ? 'Artikel aktualisiert' : 'Artikel erstellt',
      description: `${articleData.name} wurde gespeichert.`
    });
  };

  const handleEdit = (article) => {
    setEditingArticle(article);
    setFormData(article);
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Möchten Sie diesen Artikel wirklich löschen?')) {
      articleStorage.delete(id);
      loadArticles();
      toast({
        title: 'Artikel gelöscht',
        description: 'Der Artikel wurde erfolgreich gelöscht.'
      });
    }
  };

  const resetForm = () => {
    setFormData({
      articleNumber: '',
      name: '',
      description: '',
      price: 0,
      unit: 'Stück',
      taxRate: 7.7,
      category: '',
      stock: 0
    });
    setEditingArticle(null);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Artikel</h1>
        <Dialog open={isDialogOpen} onOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button className="bg-pink-600 hover:bg-pink-700">
              <Plus className="mr-2" size={20} />
              Neuer Artikel
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingArticle ? 'Artikel bearbeiten' : 'Neuer Artikel erstellen'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Artikelnummer</Label>
                  <Input
                    value={formData.articleNumber}
                    onChange={(e) => setFormData({ ...formData, articleNumber: e.target.value })}
                    placeholder="Automatisch generiert"
                  />
                </div>
                <div>
                  <Label>Kategorie</Label>
                  <Input
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label>Name *</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label>Beschreibung</Label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label>Preis (CHF) *</Label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div>
                  <Label>Einheit</Label>
                  <Select value={formData.unit} onValueChange={(value) => setFormData({ ...formData, unit: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Stück">Stück</SelectItem>
                      <SelectItem value="Stunden">Stunden</SelectItem>
                      <SelectItem value="Tage">Tage</SelectItem>
                      <SelectItem value="kg">kg</SelectItem>
                      <SelectItem value="m">m</SelectItem>
                      <SelectItem value="m²">m²</SelectItem>
                      <SelectItem value="m³">m³</SelectItem>
                      <SelectItem value="Liter">Liter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>MWST (%)</Label>
                  <Input
                    type="number"
                    value={formData.taxRate}
                    onChange={(e) => setFormData({ ...formData, taxRate: parseFloat(e.target.value) })}
                    min="0"
                    step="0.1"
                    required
                  />
                </div>
              </div>

              <div>
                <Label>Lagerbestand</Label>
                <Input
                  type="number"
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                  min="0"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Abbrechen
                </Button>
                <Button type="submit" className="bg-pink-600 hover:bg-pink-700">
                  {editingArticle ? 'Aktualisieren' : 'Erstellen'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              placeholder="Artikel suchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 py-8">
            Keine Artikel gefunden
          </div>
        ) : (
          filteredArticles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-lg bg-pink-100">
                      <Package className="text-pink-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{article.name}</h3>
                      <p className="text-xs text-gray-500">{article.articleNumber}</p>
                    </div>
                  </div>
                  {article.category && (
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                      {article.category}
                    </span>
                  )}
                </div>

                {article.description && (
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {article.description}
                  </p>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Preis:</span>
                    <span className="font-semibold text-lg">CHF {article.price.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Einheit:</span>
                    <span className="text-sm">{article.unit}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">MWST:</span>
                    <span className="text-sm">{article.taxRate}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Lager:</span>
                    <span className={`text-sm font-medium ${
                      article.stock === 0 ? 'text-red-600' : article.stock < 10 ? 'text-orange-600' : 'text-green-600'
                    }`}>
                      {article.stock}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleEdit(article)}
                  >
                    <Edit2 size={16} className="mr-1" />
                    Bearbeiten
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(article.id)}
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Articles;
