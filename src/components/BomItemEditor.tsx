import React from 'react';
import { useTranslation } from 'react-i18next';
import { Trash2, Plus } from 'lucide-react';
import type { BomItem } from '../types/bom';

interface BomItemEditorProps {
  items: BomItem[];
  onChange: (items: BomItem[]) => void;
  errors?: Record<number, { materialCode?: string; requiredQty?: string }>;
}

const BomItemEditor: React.FC<BomItemEditorProps> = ({
  items,
  onChange,
  errors = {}
}) => {
  const { t } = useTranslation();

  const addItem = () => {
    onChange([...items, { materialCode: '', requiredQty: 1 }]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof BomItem, value: string | number) => {
    const updatedItems = items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    onChange(updatedItems);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">{t('items')}</h3>
        <button
          type="button"
          onClick={addItem}
          className="
            flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg
            bg-primary hover:bg-primary/90
            text-primary-foreground
            transition-colors duration-200
          "
        >
          <Plus size={16} />
          {t('addItem')}
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex gap-3 items-start">
            <div className="flex-1">
              <input
                type="text"
                placeholder={t('materialCode')}
                value={item.materialCode}
                onChange={(e) => updateItem(index, 'materialCode', e.target.value.trim())}
                className={`
                  w-full px-3 py-2 text-sm rounded-lg border
                  bg-background text-foreground
                  border-input focus:border-ring focus:ring-2 focus:ring-ring/20
                  transition-colors duration-200 outline-none
                  ${errors[index]?.materialCode ? 'border-destructive' : ''}
                `}
              />
              {errors[index]?.materialCode && (
                <p className="text-xs text-destructive mt-1">
                  {errors[index].materialCode}
                </p>
              )}
            </div>

            <div className="w-32">
              <input
                type="number"
                placeholder={t('requiredQty')}
                value={item.requiredQty}
                min="0.01"
                step="0.01"
                onChange={(e) => updateItem(index, 'requiredQty', Number(e.target.value))}
                className={`
                  w-full px-3 py-2 text-sm rounded-lg border
                  bg-background text-foreground
                  border-input focus:border-ring focus:ring-2 focus:ring-ring/20
                  transition-colors duration-200 outline-none
                  ${errors[index]?.requiredQty ? 'border-destructive' : ''}
                `}
              />
              {errors[index]?.requiredQty && (
                <p className="text-xs text-destructive mt-1">
                  {errors[index].requiredQty}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => removeItem(index)}
              disabled={items.length === 1}
              className="
                p-2 rounded-lg
                text-muted-foreground hover:text-destructive
                hover:bg-destructive/10
                transition-colors duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">{t('validation.minOneItem')}</p>
          <button
            type="button"
            onClick={addItem}
            className="
              mt-3 px-4 py-2 text-sm font-medium rounded-lg
              bg-primary hover:bg-primary/90
              text-primary-foreground
              transition-colors duration-200
            "
          >
            {t('addItem')}
          </button>
        </div>
      )}
    </div>
  );
};

export default BomItemEditor;