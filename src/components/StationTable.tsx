import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Search, 
  Plus, 
  Eye, 
  Edit2, 
  MapPin, 
  Trash2, 
  ChevronLeft, 
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import type { Station } from '../types/station';

interface StationTableProps {
  stations: Station[];
  onView: (station: Station) => void;
  onRename: (station: Station) => void;
  onRelocate: (station: Station) => void;
  onDelete: (station: Station) => void;
  onCreate: () => void;
  isLoading?: boolean;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
  onReset: () => void;
}

const ITEMS_PER_PAGE = 10;

const StationTable: React.FC<StationTableProps> = ({
  stations,
  onView,
  onRename,
  onRelocate,
  onDelete,
  onCreate,
  isLoading = false,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onReset,
}) => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);

  // Filter and paginate stations
  const filteredStations = useMemo(() => {
    if (!searchQuery.trim()) return stations;
    
    const query = searchQuery.toLowerCase().trim();
    return stations.filter(station =>
      station.name.toLowerCase().includes(query) ||
      station.location.toLowerCase().includes(query) ||
      station.stationType.toLowerCase().includes(query)
    );
  }, [stations, searchQuery]);

  const totalPages = Math.ceil(filteredStations.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedStations = filteredStations.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // Reset to first page when search changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filteredStations.length]);

  const handleSearchKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearchSubmit();
    }
  };

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">{t('loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold text-foreground">{t('stations')}</h1>
        
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Search */}
          <div className="flex gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="
                  w-full pl-10 pr-4 py-2 text-sm
                  bg-background border border-input rounded-lg
                  focus:outline-none focus:ring-2 focus:ring-ring
                  placeholder:text-muted-foreground
                "
              />
            </div>
            <button
              onClick={onSearchSubmit}
              className="
                px-3 py-2 text-sm font-medium rounded-lg
                bg-secondary hover:bg-accent
                text-secondary-foreground hover:text-accent-foreground
                border border-border
                transition-colors duration-200
              "
            >
              {t('search')}
            </button>
            <button
              onClick={onReset}
              className="
                p-2 rounded-lg
                bg-secondary hover:bg-accent
                text-secondary-foreground hover:text-accent-foreground
                border border-border
                transition-colors duration-200
              "
              title={t('reset')}
            >
              <RotateCcw size={18} />
            </button>
          </div>

          {/* Create Button */}
          <button
            onClick={onCreate}
            className="
              flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg
              bg-primary hover:bg-primary-hover
              text-primary-foreground
              transition-colors duration-200
              whitespace-nowrap
            "
          >
            <Plus size={18} />
            {t('createStation')}
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
        {paginatedStations.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 px-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
              <Search size={24} className="text-muted-foreground" />
            </div>
            <p className="text-lg font-medium text-foreground mb-2">
              {t('noStationsFound')}
            </p>
            <p className="text-muted-foreground text-center">
              {searchQuery ? 'Try adjusting your search criteria' : 'Get started by creating your first station'}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      {t('name')}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      {t('location')}
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      {t('stationType')}
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      {t('actions')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedStations.map((station, index) => (
                    <tr 
                      key={station.id}
                      className={`
                        border-b border-border last:border-b-0
                        hover:bg-muted/30 transition-colors duration-150
                        ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}
                      `}
                    >
                      <td className="px-6 py-4">
                        <button
                          onClick={() => onView(station)}
                          className="text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                        >
                          {station.name}
                        </button>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {station.location}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {station.stationType}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 justify-end">
                          <button
                            onClick={() => onView(station)}
                            className="
                              p-2 rounded-lg
                              text-muted-foreground hover:text-primary
                              hover:bg-primary/10
                              transition-colors duration-200
                            "
                            title={t('details')}
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => onRename(station)}
                            className="
                              p-2 rounded-lg
                              text-muted-foreground hover:text-primary
                              hover:bg-primary/10
                              transition-colors duration-200
                            "
                            title={t('rename')}
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => onRelocate(station)}
                            className="
                              p-2 rounded-lg
                              text-muted-foreground hover:text-warning
                              hover:bg-warning/10
                              transition-colors duration-200
                            "
                            title={t('relocate')}
                          >
                            <MapPin size={16} />
                          </button>
                          <button
                            onClick={() => onDelete(station)}
                            className="
                              p-2 rounded-lg
                              text-muted-foreground hover:text-destructive
                              hover:bg-destructive/10
                              transition-colors duration-200
                            "
                            title={t('delete')}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4 p-4">
              {paginatedStations.map((station) => (
                <div
                  key={station.id}
                  className="bg-background border border-border rounded-lg p-4 space-y-3"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <button
                        onClick={() => onView(station)}
                        className="text-base font-medium text-primary hover:text-primary-hover transition-colors"
                      >
                        {station.name}
                      </button>
                      <p className="text-sm text-muted-foreground mt-1">
                        {station.location}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {station.stationType}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 pt-2 border-t border-border">
                    <button
                      onClick={() => onView(station)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                    >
                      <Eye size={16} />
                      {t('details')}
                    </button>
                    <button
                      onClick={() => onRename(station)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                    >
                      <Edit2 size={16} />
                      {t('rename')}
                    </button>
                    <button
                      onClick={() => onRelocate(station)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-warning hover:text-warning/80 transition-colors"
                    >
                      <MapPin size={16} />
                      {t('relocate')}
                    </button>
                    <button
                      onClick={() => onDelete(station)}
                      className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-destructive hover:text-destructive/80 transition-colors"
                    >
                      <Trash2 size={16} />
                      {t('delete')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {t('page')} {currentPage} {t('of')} {totalPages}
          </p>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 1}
              className="
                flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg
                bg-secondary hover:bg-accent
                text-secondary-foreground hover:text-accent-foreground
                border border-border
                transition-colors duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              <ChevronLeft size={16} />
              {t('prev')}
            </button>
            
            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="
                flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg
                bg-secondary hover:bg-accent
                text-secondary-foreground hover:text-accent-foreground
                border border-border
                transition-colors duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {t('next')}
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StationTable;