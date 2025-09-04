import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { stationService } from '../services/stationService';
import type { Station, CreateStationDto, RenameDto, RelocateDto } from '../types/station';

// Components
import StationTable from '../components/StationTable';
import StationForm from '../components/StationForm';
import StationDetails from '../components/StationDetails';
import RenameDialog from '../components/RenameDialog';
import RelocateDialog from '../components/RelocateDialog';
import ConfirmDialog from '../components/ConfirmDialog';
import Toast from '../components/Toast';
import LanguageSwitcher from '../components/LanguageSwitcher';

interface ToastState {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

const StationPage: React.FC = () => {
  const { t } = useTranslation();
  
  // State
  const [stations, setStations] = useState<Station[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toast, setToast] = useState<ToastState | null>(null);

  // Dialog states
  const [formDialog, setFormDialog] = useState<{
    isOpen: boolean;
    station?: Station;
    isLoading: boolean;
  }>({ isOpen: false, isLoading: false });

  const [detailsDialog, setDetailsDialog] = useState<{
    isOpen: boolean;
    station: Station | null;
  }>({ isOpen: false, station: null });

  const [renameDialog, setRenameDialog] = useState<{
    isOpen: boolean;
    station: Station | null;
    isLoading: boolean;
  }>({ isOpen: false, station: null, isLoading: false });

  const [relocateDialog, setRelocateDialog] = useState<{
    isOpen: boolean;
    station: Station | null;
    isLoading: boolean;
  }>({ isOpen: false, station: null, isLoading: false });

  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    station: Station | null;
    isLoading: boolean;
  }>({ isOpen: false, station: null, isLoading: false });

  // Show toast notification
  const showToast = useCallback((message: string, type: ToastState['type'] = 'info') => {
    setToast({ message, type });
  }, []);

  // Load stations
  const loadStations = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await stationService.getStations();
      setStations(data);
    } catch (error) {
      console.error('Failed to load stations:', error);
      showToast(t('connectionError'), 'error');
    } finally {
      setIsLoading(false);
    }
  }, [t, showToast]);

  // Initial load
  useEffect(() => {
    loadStations();
  }, [loadStations]);

  // Handle create station
  const handleCreate = () => {
    setFormDialog({ isOpen: true, isLoading: false });
  };

  // Handle form submit (create/edit)
  const handleFormSubmit = async (data: CreateStationDto) => {
    try {
      setFormDialog(prev => ({ ...prev, isLoading: true }));
      
      if (formDialog.station) {
        // Edit mode - we don't have edit endpoint, so this is just for demo
        // In real app, you'd call update API
        showToast(t('updateSuccess'), 'success');
      } else {
        // Create mode
        await stationService.createStation(data);
        showToast(t('stationCreated'), 'success');
      }
      
      await loadStations();
      setFormDialog({ isOpen: false, isLoading: false });
    } catch (error) {
      console.error('Failed to save station:', error);
      showToast(t('serverError'), 'error');
      setFormDialog(prev => ({ ...prev, isLoading: false }));
    }
  };

  // Handle view station
  const handleView = (station: Station) => {
    setDetailsDialog({ isOpen: true, station });
  };

  // Handle rename station
  const handleRename = (station: Station) => {
    setRenameDialog({ isOpen: true, station, isLoading: false });
  };

  const handleRenameSubmit = async (data: RenameDto) => {
    if (!renameDialog.station) return;

    try {
      setRenameDialog(prev => ({ ...prev, isLoading: true }));
      await stationService.renameStation(renameDialog.station.id, data);
      showToast(t('stationRenamed'), 'success');
      await loadStations();
      setRenameDialog({ isOpen: false, station: null, isLoading: false });
    } catch (error) {
      console.error('Failed to rename station:', error);
      showToast(t('serverError'), 'error');
      setRenameDialog(prev => ({ ...prev, isLoading: false }));
    }
  };

  // Handle relocate station
  const handleRelocate = (station: Station) => {
    setRelocateDialog({ isOpen: true, station, isLoading: false });
  };

  const handleRelocateSubmit = async (data: RelocateDto) => {
    if (!relocateDialog.station) return;

    try {
      setRelocateDialog(prev => ({ ...prev, isLoading: true }));
      await stationService.relocateStation(relocateDialog.station.id, data);
      showToast(t('stationRelocated'), 'success');
      await loadStations();
      setRelocateDialog({ isOpen: false, station: null, isLoading: false });
    } catch (error) {
      console.error('Failed to relocate station:', error);
      showToast(t('serverError'), 'error');
      setRelocateDialog(prev => ({ ...prev, isLoading: false }));
    }
  };

  // Handle delete station
  const handleDelete = (station: Station) => {
    setDeleteDialog({ isOpen: true, station, isLoading: false });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteDialog.station) return;

    try {
      setDeleteDialog(prev => ({ ...prev, isLoading: true }));
      await stationService.deleteStation(deleteDialog.station.id);
      showToast(t('stationDeleted'), 'success');
      await loadStations();
      setDeleteDialog({ isOpen: false, station: null, isLoading: false });
    } catch (error) {
      console.error('Failed to delete station:', error);
      showToast(t('serverError'), 'error');
      setDeleteDialog(prev => ({ ...prev, isLoading: false }));
    }
  };

  // Handle search
  const handleSearchSubmit = () => {
    // In a real app, you might want to call API with search params
    // For now, filtering is done client-side in StationTable
  };

  const handleReset = () => {
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Language Switcher */}
        <div className="flex justify-end mb-6">
          <LanguageSwitcher />
        </div>

        {/* Main Content */}
        <StationTable
          stations={stations}
          onView={handleView}
          onRename={handleRename}
          onRelocate={handleRelocate}
          onDelete={handleDelete}
          onCreate={handleCreate}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearchSubmit}
          onReset={handleReset}
        />

        {/* Dialogs */}
        <StationForm
          isOpen={formDialog.isOpen}
          station={formDialog.station}
          onSubmit={handleFormSubmit}
          onClose={() => setFormDialog({ isOpen: false, isLoading: false })}
          isLoading={formDialog.isLoading}
        />

        <StationDetails
          isOpen={detailsDialog.isOpen}
          station={detailsDialog.station}
          onClose={() => setDetailsDialog({ isOpen: false, station: null })}
        />

        <RenameDialog
          isOpen={renameDialog.isOpen}
          currentName={renameDialog.station?.name || ''}
          onSubmit={handleRenameSubmit}
          onClose={() => setRenameDialog({ isOpen: false, station: null, isLoading: false })}
          isLoading={renameDialog.isLoading}
        />

        <RelocateDialog
          isOpen={relocateDialog.isOpen}
          currentLocation={relocateDialog.station?.location || ''}
          onSubmit={handleRelocateSubmit}
          onClose={() => setRelocateDialog({ isOpen: false, station: null, isLoading: false })}
          isLoading={relocateDialog.isLoading}
        />

        <ConfirmDialog
          isOpen={deleteDialog.isOpen}
          title={t('delete')}
          message={t('confirmDeleteMessage')}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteDialog({ isOpen: false, station: null, isLoading: false })}
          isLoading={deleteDialog.isLoading}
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
    </div>
  );
};

export default StationPage;