import React from 'react';
import { useTranslation } from 'react-i18next';
import { X, MapPin, Tag, Building } from 'lucide-react';
import type { Station } from '../types/station';

interface StationDetailsProps {
  isOpen: boolean;
  station: Station | null;
  onClose: () => void;
}

const StationDetails: React.FC<StationDetailsProps> = ({
  isOpen,
  station,
  onClose,
}) => {
  const { t } = useTranslation();

  if (!isOpen || !station) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Dialog */}
      <div className="relative bg-card text-card-foreground rounded-lg shadow-lg p-6 w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">{t('stationDetails')}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {/* Name */}
          <div className="flex items-start gap-3">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <Building size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {t('name')}
              </p>
              <p className="text-base font-semibold text-foreground">
                {station.name}
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-3">
            <div className="p-2 bg-success/10 text-success rounded-lg">
              <MapPin size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {t('location')}
              </p>
              <p className="text-base text-foreground">
                {station.location}
              </p>
            </div>
          </div>

          {/* Station Type */}
          <div className="flex items-start gap-3">
            <div className="p-2 bg-warning/10 text-warning rounded-lg">
              <Tag size={18} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {t('stationType')}
              </p>
              <p className="text-base text-foreground">
                {station.stationType}
              </p>
            </div>
          </div>

          {/* ID */}
          <div className="pt-4 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground mb-1">
              ID
            </p>
            <p className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
              {station.id}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end pt-6">
          <button
            onClick={onClose}
            className="
              px-4 py-2 text-sm font-medium rounded-lg
              bg-primary hover:bg-primary-hover
              text-primary-foreground
              transition-colors duration-200
            "
          >
            {t('confirm')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StationDetails;