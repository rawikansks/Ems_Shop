import api from './api';
import type { Station, CreateStationDto, RenameDto, RelocateDto, StationSearchParams } from '../types/station';

export const stationService = {
  async getStations(params?: StationSearchParams): Promise<Station[]> {
    const response = await api.get('/api/Stations', { params });
    return response.data;
  },

  async getStationById(id: string): Promise<Station> {
    const response = await api.get(`/api/Stations/${id}`);
    return response.data;
  },

  async createStation(dto: CreateStationDto): Promise<Station> {
    const response = await api.post('/api/Stations', dto);
    return response.data;
  },

  async deleteStation(id: string): Promise<void> {
    await api.delete(`/api/Stations/${id}`);
  },

  async renameStation(id: string, dto: RenameDto): Promise<Station> {
    const response = await api.put(`/api/Stations/${id}/rename`, dto);
    return response.data;
  },

  async relocateStation(id: string, dto: RelocateDto): Promise<Station> {
    const response = await api.put(`/api/Stations/${id}/relocate`, dto);
    return response.data;
  },
};