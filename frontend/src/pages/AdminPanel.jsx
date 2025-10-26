import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { LogOut, Plus, Trash2, ChevronUp, ChevronDown, Edit2, Check, X } from 'lucide-react';
import { toast } from 'sonner';
import { 
  getGameData, 
  addItem, 
  updateItem, 
  deleteItem, 
  moveItemUp, 
  moveItemDown,
  isAdminLoggedIn,
  adminLogout
} from '@/utils/gameData';
import AdminLoginModal from '@/components/AdminLoginModal';

export const AdminPanel = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [gameData, setGameData] = useState({ boys: { truth: [], dare: [] }, girls: { truth: [], dare: [] } });
  const [activeCategory, setActiveCategory] = useState('boys');
  const [newText, setNewText] = useState({ truth: '', dare: '' });
  const [editingItem, setEditingItem] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    setIsLoggedIn(isAdminLoggedIn());
    if (isAdminLoggedIn()) {
      loadData();
    }
  }, []);

  const loadData = () => {
    setGameData(getGameData());
  };

  const handleLogout = () => {
    adminLogout();
    setIsLoggedIn(false);
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleAdd = (type) => {
    const text = newText[type].trim();
    if (!text) {
      toast.error('Please enter some text');
      return;
    }
    if (text.length > 200) {
      toast.error('Text must be 200 characters or less');
      return;
    }

    addItem(activeCategory, type, text);
    setNewText({ ...newText, [type]: '' });
    loadData();
    toast.success('Item added successfully');
  };

  const handleDelete = (type, index) => {
    deleteItem(activeCategory, type, index);
    loadData();
    toast.success('Item deleted');
  };

  const handleMoveUp = (type, index) => {
    moveItemUp(activeCategory, type, index);
    loadData();
  };

  const handleMoveDown = (type, index) => {
    moveItemDown(activeCategory, type, index);
    loadData();
  };

  const startEdit = (type, index, currentText) => {
    setEditingItem({ type, index });
    setEditText(currentText);
  };

  const saveEdit = () => {
    if (!editText.trim()) {
      toast.error('Text cannot be empty');
      return;
    }
    if (editText.length > 200) {
      toast.error('Text must be 200 characters or less');
      return;
    }

    updateItem(activeCategory, editingItem.type, editingItem.index, editText);
    setEditingItem(null);
    setEditText('');
    loadData();
    toast.success('Item updated');
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setEditText('');
  };

  const onLoginSuccess = () => {
    setIsLoggedIn(true);
    loadData();
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <AdminLoginModal open={true} onOpenChange={() => navigate('/')} onLoginSuccess={onLoginSuccess} />
      </div>
    );
  }

  const renderItems = (type) => {
    const items = gameData[activeCategory]?.[type] || [];
    
    if (items.length === 0) {
      return (
        <p className="text-center text-muted-foreground py-8">No items yet. Add your first one below!</p>
      );
    }

    return (
      <div className="space-y-3">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-muted/50 border border-primary/20 rounded-lg p-4"
          >
            {editingItem?.type === type && editingItem?.index === index ? (
              <div className="space-y-3">
                <Textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  maxLength={200}
                  className="bg-input border-border text-foreground"
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={saveEdit} className="bg-primary hover:bg-primary/90">
                    <Check className="w-4 h-4 mr-1" /> Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={cancelEdit} className="border-primary/50">
                    <X className="w-4 h-4 mr-1" /> Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-start gap-3">
                <span className="text-primary font-bold min-w-[30px]">{index + 1}.</span>
                <p className="flex-1 text-foreground leading-relaxed">{item}</p>
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleMoveUp(type, index)}
                    disabled={index === 0}
                    className="h-8 w-8 p-0 hover:bg-primary/20"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleMoveDown(type, index)}
                    disabled={index === items.length - 1}
                    className="h-8 w-8 p-0 hover:bg-primary/20"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => startEdit(type, index, item)}
                    className="h-8 w-8 p-0 hover:bg-primary/20"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDelete(type, index)}
                    className="h-8 w-8 p-0 hover:bg-destructive/20 text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen p-4 sm:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <motion.h1
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="horror-title text-4xl sm:text-5xl font-bold"
          >
            Admin Panel
          </motion.h1>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-primary/50 hover:bg-card hover:border-primary text-foreground"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        {/* Category Selection */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory}>
          <TabsList className="bg-card border border-primary/30">
            <TabsTrigger 
              value="boys" 
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Boys
            </TabsTrigger>
            <TabsTrigger 
              value="girls"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Girls
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
        {/* Truth Section */}
        <Card className="bg-card/50 backdrop-blur-sm border-primary/30">
          <CardHeader>
            <CardTitle className="text-2xl text-primary horror-subtitle">Truth</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Items List */}
            {renderItems('truth')}

            {/* Add New */}
            <div className="space-y-3 pt-4 border-t border-primary/20">
              <h3 className="font-semibold text-foreground">Add New Truth</h3>
              <Textarea
                placeholder="Enter truth prompt (max 200 characters)..."
                value={newText.truth}
                onChange={(e) => setNewText({ ...newText, truth: e.target.value })}
                maxLength={200}
                className="bg-input border-border text-foreground"
                rows={3}
              />
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">
                  {newText.truth.length}/200
                </span>
                <Button
                  onClick={() => handleAdd('truth')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Truth
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dare Section */}
        <Card className="bg-card/50 backdrop-blur-sm border-primary/30">
          <CardHeader>
            <CardTitle className="text-2xl text-primary horror-subtitle">Dare</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Items List */}
            {renderItems('dare')}

            {/* Add New */}
            <div className="space-y-3 pt-4 border-t border-primary/20">
              <h3 className="font-semibold text-foreground">Add New Dare</h3>
              <Textarea
                placeholder="Enter dare prompt (max 200 characters)..."
                value={newText.dare}
                onChange={(e) => setNewText({ ...newText, dare: e.target.value })}
                maxLength={200}
                className="bg-input border-border text-foreground"
                rows={3}
              />
              <div className="flex justify-between items-center">
                <span className="text-xs text-muted-foreground">
                  {newText.dare.length}/200
                </span>
                <Button
                  onClick={() => handleAdd('dare')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Dare
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminPanel;
