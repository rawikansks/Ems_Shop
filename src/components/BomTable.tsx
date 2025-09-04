import React from 'react';
import { useTranslation } from 'react-i18next';
import { Eye, Edit, Plus, Trash2 } from 'lucide-react';
import type { Bom } from '../types/bom';

interface BomTableProps {
  boms: Bom[];
  loading?: boolean;
  onView: (bom: Bom) => void;
  onEdit: (bom: Bom) => void;
  onAddItems: (bom: Bom) => void;
  onDelete: (bom: Bom) => void;
}

const BomTable: React.FC<BomTableProps> = ({
  boms,
  loading,
  onView,
  onEdit,
  onAddItems,
  onDelete,
}) => {
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        <span className="ml-2 text-muted-foreground">{t('loading')}</span>
      </div>
    );
  }

  if (boms.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">{t('noData')}</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full">
        <thead className="bg-muted/50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t('productCode')}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t('revision')}
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t('itemsCount')}
            </th>
            <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {t('actions')}
            </th>
          </tr>
        </thead>
        <tbody className="bg-background divide-y divide-border">
          {boms.map((bom) => (
            <tr key={bom.id} className="hover:bg-muted/30 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <button
                  onClick={() => onView(bom)}
                  className="
                    text-sm font-medium text-primary hover:text-primary/80
                    transition-colors duration-200
                  "
                >
                  {bom.productCode}
                </button>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="text-sm text-foreground">{bom.revision}</span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="text-sm text-muted-foreground">
                  {bom.bomItems.length} {t('items').toLowerCase()}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right">
                <div className="flex items-center justify-end gap-2">
                  <button
                    onClick={() => onView(bom)}
                    className="
                      p-2 rounded-lg text-muted-foreground hover:text-primary
                      hover:bg-primary/10 transition-colors duration-200
                    "
                    title={t('details')}
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    onClick={() => onEdit(bom)}
                    className="
                      p-2 rounded-lg text-muted-foreground hover:text-primary
                      hover:bg-primary/10 transition-colors duration-200
                    "
                    title={t('edit')}
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => onAddItems(bom)}
                    className="
                      p-2 rounded-lg text-muted-foreground hover:text-primary
                      hover:bg-primary/10 transition-colors duration-200
                    "
                    title={t('addItems')}
                  >
                    <Plus size={16} />
                  </button>
                  <button
                    onClick={() => onDelete(bom)}
                    className="
                      p-2 rounded-lg text-muted-foreground hover:text-destructive
                      hover:bg-destructive/10 transition-colors duration-200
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
  );
};

export default BomTable;