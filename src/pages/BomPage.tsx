import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, RotateCcw, Plus } from 'lucide-react';
import { bomService } from '../services/bomService';
import type { Bom, CreateBomDto, UpdateBomDto, AddItemsDto } from '../types/bom';
import BomTable from '../components/BomTable';
import BomForm from '../components/BomForm';
import BomDetails from '../components/BomDetails';
import AddItemsDialog from '../components/AddItemsDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import LanguageSwitcher from '../components/LanguageSwitcher';

const BomPage: React.FC = () => {
  const { t } = useTranslation();

  // State
  const [boms, setBoms] = useState<Bom[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Dialog states
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [selectedBom, setSelectedBom] = useState<Bom | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showAddItems, setShowAddItems] = useState(false);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [bomToDelete, setBomToDelete] = useState<Bom | null>(null);

  // Loading states
  const [formLoading, setFormLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [addItemsLoading, setAddItemsLoading] = useState(false);

  // Toast state
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'warning' | 'info';
  } | null>(null);

  const showToast = (message: string, type: 'success' | 'error' | 'warning' | 'info' = 'success') => {
    setToast({ message, type });
  };

  // Load BOMs
  const loadBoms = async (query?: string) => {
    try {
      setLoading(true);
      const params = query ? { q: query } : undefined;
      const data = await bomService.getBoms(params);
      setBoms(data);
    } catch (error) {
      console.error('Error loading BOMs:', error);
      showToast(t('error'), 'error');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    loadBoms();
  }, []);

  // Handlers
  const handleSearch = () => {
    loadBoms(searchQuery);
  };

  const handleReset = () => {
    setSearchQuery('');
    loadBoms();
  };

  const handleCreate = () => {
    setSelectedBom(null);
    setFormMode('create');
    setShowForm(true);
  };

  const handleView = (bom: Bom) => {
    setSelectedBom(bom);
    setShowDetails(true);
  };

  const handleEdit = (bom: Bom) => {
    setSelectedBom(bom);
    setFormMode('edit');
    setShowForm(true);
  };

  const handleAddItems = (bom: Bom) => {
    setSelectedBom(bom);
    setShowAddItems(true);
  };

  const handleDelete = (bom: Bom) => {
    setBomToDelete(bom);
    setShowConfirmDelete(true);
  };

  const handleFormSubmit = async (data: CreateBomDto | UpdateBomDto) => {
    try {
      setFormLoading(true);
      
      if (formMode === 'create') {
        await bomService.createBom(data as CreateBomDto);
        showToast(t('createSuccess'));
      } else if (selectedBom) {
        await bomService.updateBom(selectedBom.id, data as UpdateBomDto);
        showToast(t('updateSuccess'));
      }
      
      await loadBoms(searchQuery);
    } catch (error) {
      console.error('Error submitting form:', error);
      showToast(t('error'), 'error');
    } finally {
      setFormLoading(false);
    }
  };

  const handleAddItemsSubmit = async (data: AddItemsDto) => {
    if (!selectedBom) return;
    
    try {
      setAddItemsLoading(true);
      await bomService.addItems(selectedBom.id, data);
      showToast(t('addItemsSuccess'));
      await loadBoms(searchQuery);
    } catch (error) {
      console.error('Error adding items:', error);
      showToast(t('error'), 'error');
    } finally {
      setAddItemsLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!bomToDelete) return;
    
    try {
      setDeleteLoading(true);
      await bomService.deleteBom(bomToDelete.id);
      showToast(t('deleteSuccess'));
      await loadBoms(searchQuery);
    } catch (error) {
      console.error('Error deleting BOM:', error);
      showToast(t('error'), 'error');
    } finally {
      setDeleteLoading(false);
      setShowConfirmDelete(false);
      setBomToDelete(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold text-foreground">{t('boms')}</h1>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="
                  w-full pl-4 pr-10 py-2 text-sm rounded-lg border
                  bg-background text-foreground
                  border-input focus:border-ring focus:ring-2 focus:ring-ring/20
                  transition-colors duration-200 outline-none
                "
              />
            </div>
            <button
              onClick={handleSearch}
              className="
                px-4 py-2 rounded-lg border border-input
                bg-background hover:bg-accent
                text-foreground hover:text-accent-foreground
                transition-colors duration-200
              "
            >
              <Search size={16} />
            </button>
            <button
              onClick={handleReset}
              className="
                px-4 py-2 rounded-lg border border-input
                bg-background hover:bg-accent
                text-foreground hover:text-accent-foreground
                transition-colors duration-200
              "
            >
              <RotateCcw size={16} />
            </button>
          </div>

          {/* Create Button */}
          <button
            onClick={handleCreate}
            className="
              flex items-center gap-2 px-4 py-2 rounded-lg
              bg-primary hover:bg-primary/90
              text-primary-foreground
              transition-colors duration-200
            "
          >
            <Plus size={16} />
            {t('create')} {t('bom')}
          </button>
        </div>

        {/* Table */}
        <BomTable
          boms={boms}
          loading={loading}
          onView={handleView}
          onEdit={handleEdit}
          onAddItems={handleAddItems}
          onDelete={handleDelete}
        />
      </main>

      {/* Dialogs */}
      <BomForm
        isOpen={showForm}
        mode={formMode}
        bom={selectedBom}
        onSubmit={handleFormSubmit}
        onClose={() => setShowForm(false)}
        isLoading={formLoading}
      />

      <BomDetails
        isOpen={showDetails}
        bom={selectedBom}
        onClose={() => setShowDetails(false)}
      />

      <AddItemsDialog
        isOpen={showAddItems}
        bomProductCode={selectedBom?.productCode || ''}
        onSubmit={handleAddItemsSubmit}
        onClose={() => setShowAddItems(false)}
        isLoading={addItemsLoading}
      />

      <ConfirmDialog
        isOpen={showConfirmDelete}
        title={t('confirmDeleteTitle')}
        message={t('confirmDeleteMessage')}
        onConfirm={handleConfirmDelete}
        onCancel={() => {
          setShowConfirmDelete(false);
          setBomToDelete(null);
        }}
        isLoading={deleteLoading}
      />

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default BomPage;