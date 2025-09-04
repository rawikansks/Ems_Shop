import React from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';
import type { Bom } from '../types/bom';

interface BomDetailsProps {
  isOpen: boolean;
  bom: Bom | null;
  onClose: () => void;
}

const BomDetails: React.FC<BomDetailsProps> = ({
  isOpen,
  bom,
  onClose,
}) => {
  const { t } = useTranslation();

  if (!isOpen || !bom) return null;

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
            {t('bom')} {t('details')}
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-accent rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                {t('productCode')}
              </label>
              <p className="text-lg font-semibold text-foreground">
                {bom.productCode}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">
                {t('revision')}
              </label>
              <p className="text-lg font-semibold text-foreground">
                {bom.revision}
              </p>
            </div>
          </div>

          {/* Items */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">
              {t('items')} ({bom.bomItems.length})
            </h3>
            
            {bom.bomItems.length > 0 ? (
              <div className="overflow-hidden rounded-lg border border-border">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {t('materialCode')}
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        {t('requiredQty')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-background divide-y divide-border">
                    {bom.bomItems.map((item, index) => (
                      <tr key={index} className="hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm text-foreground">
                          {item.materialCode}
                        </td>
                        <td className="px-4 py-3 text-sm text-foreground text-right">
                          {item.requiredQty}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 bg-muted/20 rounded-lg">
                <p className="text-muted-foreground">{t('noData')}</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-border">
          <button
            onClick={onClose}
            className="
              px-4 py-2 text-sm font-medium rounded-lg
              bg-secondary hover:bg-accent
              text-secondary-foreground hover:text-accent-foreground
              border border-border
              transition-colors duration-200
            "
          >
            {t('cancel')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BomDetails;