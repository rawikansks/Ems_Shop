import React from 'react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { RelocateDto } from '../types/station';

interface RelocateDialogProps {
  isOpen: boolean;
  currentLocation: string;
  onSubmit: (data: RelocateDto) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const RelocateDialog: React.FC<RelocateDialogProps> = ({
  isOpen,
  currentLocation,
  onSubmit,
  onClose,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RelocateDto>({
    defaultValues: {
      newLocation: currentLocation,
    },
  });

  React.useEffect(() => {
    if (isOpen) {
      reset({ newLocation: currentLocation });
    }
  }, [isOpen, currentLocation, reset]);

  const handleFormSubmit = async (data: RelocateDto) => {
    const trimmedData = {
      newLocation: data.newLocation.trim(),
    };
    
    await onSubmit(trimmedData);
    onClose();
  };

  if (!isOpen) return null;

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
          <h2 className="text-xl font-semibold">{t('relocateStation')}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
            disabled={isLoading}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div>
            <label 
              htmlFor="newLocation" 
              className="block text-sm font-medium mb-2"
            >
              {t('newLocation')} *
            </label>
            <input
              id="newLocation"
              type="text"
              placeholder={t('enterNewLocation')}
              {...register('newLocation', { 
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
            {errors.newLocation && (
              <p className="text-destructive text-xs mt-1">{errors.newLocation.message}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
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
              {isLoading ? t('loading') : t('relocate')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RelocateDialog;