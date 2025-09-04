import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { BomItem, AddItemsDto } from '../types/bom';
import BomItemEditor from './BomItemEditor';

interface AddItemsDialogProps {
  isOpen: boolean;
  bomProductCode: string;
  onSubmit: (data: AddItemsDto) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const AddItemsDialog: React.FC<AddItemsDialogProps> = ({
  isOpen,
  bomProductCode,
  onSubmit,
  onClose,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  
  const [items, setItems] = useState<BomItem[]>([{ materialCode: '', requiredQty: 1 }]);
  const [errors, setErrors] = useState<Record<number, { materialCode?: string; requiredQty?: string }>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<number, { materialCode?: string; requiredQty?: string }> = {};
    
    items.forEach((item, index) => {
      if (!item.materialCode.trim()) {
        newErrors[index] = { ...newErrors[index], materialCode: t('validation.required') };
      }
      if (!item.requiredQty || item.requiredQty <= 0) {
        newErrors[index] = { ...newErrors[index], requiredQty: t('validation.minQty') };
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const submitData: AddItemsDto = {
        items: items.map(item => ({
          materialCode: item.materialCode.trim(),
          requiredQty: item.requiredQty,
        })),
      };

      await onSubmit(submitData);
      onClose();
      // Reset form
      setItems([{ materialCode: '', requiredQty: 1 }]);
      setErrors({});
    } catch (error) {
      console.error('Add items submission error:', error);
    }
  };

  const handleClose = () => {
    onClose();
    // Reset form
    setItems([{ materialCode: '', requiredQty: 1 }]);
    setErrors({});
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
      <div className="relative bg-card text-card-foreground rounded-lg shadow-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold">
            {t('addItems')} - {bomProductCode}
          </h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-accent rounded transition-colors"
            disabled={isLoading}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            <BomItemEditor
              items={items}
              onChange={setItems}
              errors={errors}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end p-6 border-t border-border">
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="
                px-4 py-2 text-sm font-medium rounded-lg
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
                px-4 py-2 text-sm font-medium rounded-lg
                bg-primary hover:bg-primary/90
                text-primary-foreground
                transition-colors duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {isLoading ? t('loading') : t('addItems')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemsDialog;