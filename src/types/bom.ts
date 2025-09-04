export type BomItem = {
  materialCode: string;
  requiredQty: number;
};

export type Bom = {
  id: string;
  productCode: string;
  revision: string;
  bomItems: BomItem[];
};

export type CreateBomDto = {
  productCode: string;
  revision: string;
  items: BomItem[];
};

export type UpdateBomDto = {
  productCode: string;
  revision: string;
  items: BomItem[];
};

export type AddItemsDto = {
  items: BomItem[];
};

export type BomSearchParams = {
  q?: string;
  page?: number;
  pageSize?: number;
};