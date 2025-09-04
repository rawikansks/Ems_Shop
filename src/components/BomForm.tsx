import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { Bom, CreateBomDto, UpdateBomDto, BomItem } from '../types/bom';
import BomItemEditor from './BomItemEditor';

interface BomFormProps {
  isOpen: boolean;
  mode: 'create' | 'edit';
  bom?: Bom;
  onSubmit: (data: CreateBomDto | UpdateBomDto) => Promise<void>;
  onClose: () => void;
  isLoading?: boolean;
}

const BomForm: React.FC<BomFormProps> = ({
  isOpen,
  mode,
  bom,
  onSubmit,
  onClose,
  isLoading = false,
}) => {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    productCode: '',
    revision: '',
    items: [{ materialCode: '', requiredQty: 1 }] as BomItem[],
  });
  
  const [errors, setErrors] = useState<{
    productCode?: string;
    revision?: string;
    items?: Record<number, { materialCode?: string; requiredQty?: string }>;
    general?: string;
  }>({});

  // Reset form when mode or bom changes
  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && bom) {
        setFormData({
          productCode: bom.productCode,
          revision: bom.revision,
          items: bom.bomItems.length > 0 ? bom.bomItems : [{ materialCode: '', requiredQty: 1 }],
        });
      } else {
        setFormData({
          productCode: '',
          revision: '',
          items: [{ materialCode: '', requiredQty: 1 }],
        });
      }
      setErrors({});
    }
  }, [isOpen, mode, bom]);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    // Validate basic fields
    if (!formData.productCode.trim()) {
      newErrors.productCode = t('validation.required');
    }
    if (!formData.revision.trim()) {
      newErrors.revision = t('validation.required');
    }

    // Validate items
    if (formData.items.length === 0) {
      newErrors.general = t('validation.minOneItem');
    } else {
      const itemErrors: Record<number, { materialCode?: string; requiredQty?: string }> = {};
      
      formData.items.forEach((item, index) => {
        if (!item.materialCode.trim()) {
          itemErrors[index] = { ...itemErrors[index], materialCode: t('validation.required') };
        }
        if (!item.requiredQty || item.requiredQty <= 0) {
          itemErrors[index] = { ...itemErrors[index], requiredQty: t('validation.minQty') };
        }
      });

      if (Object.keys(itemErrors).length > 0) {
        newErrors.items = itemErrors;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const submitData = {
        productCode: formData.productCode.trim(),
        revision: formData.revision.trim(),
        items: formData.items.map(item => ({
          materialCode: item.materialCode.trim(),
          requiredQty: item.requiredQty,
        })),
      };

      await onSubmit(submitData);
      onClose();
    } catch (error) {
      console.error('Form submission error:', error);
    }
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
      <div className="relative bg-card text-card-foreground rounded-lg shadow-lg w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold">
            {mode === 'create' ? t('create') : t('edit')} {t('bom')}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
            disabled={isLoading}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <div className="p-6 space-y-4 overflow-y-auto flex-1">
            {/* Product Code */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t('productCode')} *
              </label>
              <input
                type="text"
                value={formData.productCode}
                onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
                disabled={isLoading}
                className={`
                  w-full px-3 py-2 text-sm rounded-lg border
                  bg-background text-foreground
                  border-input focus:border-ring focus:ring-2 focus:ring-ring/20
                  transition-colors duration-200 outline-none
                  disabled:opacity-50 disabled:cursor-not-allowed
                  ${errors.productCode ? 'border-destructive' : ''}
                `}
                placeholder={t('productCode')}
              />
              {errors.productCode && (
                <p className="text-xs text-destructive mt-1">{errors.productCode}</p>
              )}
            </div>

            {/* Revision */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t('revision')} *
              </label>
              <input
                type="text"
                value={formData.revision}
                onChange={(e) => setFormData({ ...formData, revision: e.target.value })}
                disabled={isLoading}
                className={`
                  w-full px-3 py-2 text-sm rounded-lg border
                  bg-background text-foreground
                  border-input focus:border-ring focus:ring-2 focus:ring-ring/20
                  transition-colors duration-200 outline-none
                  disabled:opacity-50 disabled:cursor-not-allowed
                  ${errors.revision ? 'border-destructive' : ''}
                `}
                placeholder={t('revision')}
              />
              {errors.revision && (
                <p className="text-xs text-destructive mt-1">{errors.revision}</p>
              )}
            </div>

            {/* Items Editor */}
            <BomItemEditor
              items={formData.items}
              onChange={(items) => setFormData({ ...formData, items })}
              errors={errors.items}
            />

            {/* General errors */}
            {errors.general && (
              <p className="text-sm text-destructive">{errors.general}</p>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end p-6 border-t border-border">
            <button
              type="button"
              onClick={onClose}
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
              {isLoading ? t('loading') : t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BomForm;