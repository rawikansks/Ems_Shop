export interface Station {
  id: string;
  name: string;
  location: string;
  stationType: string;
}

export interface CreateStationDto {
  name: string;
  location: string;
  stationType: string;
}

export interface RenameDto {
  newName: string;
}

export interface RelocateDto {
  newLocation: string;
}

export interface StationSearchParams {
  q?: string;
  page?: number;
  pageSize?: number;
}