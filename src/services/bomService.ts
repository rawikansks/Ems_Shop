import api from './api';
import type { 
  Bom, 
  CreateBomDto, 
  UpdateBomDto, 
  AddItemsDto, 
  BomSearchParams 
} from '../types/bom';

export const bomService = {
  async getBoms(params?: BomSearchParams): Promise<Bom[]> {
    const response = await api.get('/api/Bom', { params });
    return response.data;
  },

  async getBomById(id: string): Promise<Bom> {
    const response = await api.get(`/api/Bom/${id}`);
    return response.data;
  },

  async createBom(dto: CreateBomDto): Promise<Bom> {
    const response = await api.post('/api/Bom', dto);
    return response.data;
  },

  async updateBom(id: string, dto: UpdateBomDto): Promise<Bom> {
    const response = await api.put(`/api/Bom/${id}`, dto);
    return response.data;
  },

  async deleteBom(id: string): Promise<void> {
    await api.delete(`/api/Bom/${id}`);
  },

  async addItems(id: string, dto: AddItemsDto): Promise<Bom> {
    const response = await api.post(`/api/Bom/${id}/items`, dto);
    return response.data;
  },
};