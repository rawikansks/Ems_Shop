import React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { Station, CreateStationDto } from '../types/station';

interface StationFormProps {
  isOpen: boolean;
  station?: Station;
  onSubmit: (data: CreateStationDto) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const StationForm: React.FC<StationFormProps> = ({
  isOpen,
  station,
  onSubmit,
  onClose,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<CreateStationDto>({
    defaultValues: {
      name: station?.name || '',
      location: station?.location || '',
      stationType: station?.stationType || '',
    },
  });

  React.useEffect(() => {
    if (isOpen) {
      reset({
        name: station?.name || '',
        location: station?.location || '',
        stationType: station?.stationType || '',
      });
    }
  }, [isOpen, station, reset]);

  const handleClose = () => {
    if (isDirty && !window.confirm('Are you sure you want to close? Unsaved changes will be lost.')) {
      return;
    }
    onClose();
  };

  const handleFormSubmit = async (data: CreateStationDto) => {
    // Trim whitespace
    const trimmedData = {
      name: data.name.trim(),
      location: data.location.trim(),
      stationType: data.stationType.trim(),
    };
    
    await onSubmit(trimmedData);
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Dialog */}
      <div className="relative bg-card text-card-foreground rounded-lg shadow-lg p-6 w-full max-w-md mx-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">
            {station ? t('editStation') : t('createStation')}
          </h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-accent rounded transition-colors"
            disabled={isLoading}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          {/* Name Field */}
          <div>
            <label 
              htmlFor="name" 
              className="block text-sm font-medium mb-2"
            >
              {t('name')} *
            </label>
            <input
              id="name"
              type="text"
              placeholder={t('enterName')}
              {...register('name', { 
                required: t('required'),
                validate: (value) => value.trim().length > 0 || t('required')
              })}
              className="
                w-full px-3 py-2 text-sm
                bg-background border border-input rounded-lg
                focus:outline-none focus:ring-2 focus:ring-ring
                placeholder:text-muted-foreground
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              disabled={isLoading}
            />
            {errors.name && (
              <p className="text-destructive text-xs mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Location Field */}
          <div>
            <label 
              htmlFor="location" 
              className="block text-sm font-medium mb-2"
            >
              {t('location')} *
            </label>
            <input
              id="location"
              type="text"
              placeholder={t('enterLocation')}
              {...register('location', { 
                required: t('required'),
                validate: (value) => value.trim().length > 0 || t('required')
              })}
              className="
                w-full px-3 py-2 text-sm
                bg-background border border-input rounded-lg
                focus:outline-none focus:ring-2 focus:ring-ring
                placeholder:text-muted-foreground
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              disabled={isLoading}
            />
            {errors.location && (
              <p className="text-destructive text-xs mt-1">{errors.location.message}</p>
            )}
          </div>

          {/* Station Type Field */}
          <div>
            <label 
              htmlFor="stationType" 
              className="block text-sm font-medium mb-2"
            >
              {t('stationType')} *
            </label>
            <input
              id="stationType"
              type="text"
              placeholder={t('enterStationType')}
              {...register('stationType', { 
                required: t('required'),
                validate: (value) => value.trim().length > 0 || t('required')
              })}
              className="
                w-full px-3 py-2 text-sm
                bg-background border border-input rounded-lg
                focus:outline-none focus:ring-2 focus:ring-ring
                placeholder:text-muted-foreground
                disabled:opacity-50 disabled:cursor-not-allowed
              "
              disabled={isLoading}
            />
            {errors.stationType && (
              <p className="text-destructive text-xs mt-1">{errors.stationType.message}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="
                flex-1 px-4 py-2 text-sm font-medium rounded-lg
                bg-secondary hover:bg-accent
                text-secondary-foreground hover:text-accent-foreground
                border border-border
                transition-colors duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="
                flex-1 px-4 py-2 text-sm font-medium rounded-lg
                bg-primary hover:bg-primary-hover
                text-primary-foreground
                transition-colors duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {isLoading ? t('loading') : t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StationForm;