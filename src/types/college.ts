export interface College {
  id: string;

  name: string;

  location: string;

  fees: number;

  rating: number;

  description: string;

  imageUrl: string | null;

  averagePackage?: number | null;

  highestPackage?: number | null;

  ranking?: number | null;

  pros?: string | null;

  cons?: string | null;
}