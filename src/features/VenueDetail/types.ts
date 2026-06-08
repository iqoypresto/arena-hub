export interface Court {
  id: number;
  name: string;
  price: number;
}

export interface Venue {
  id: number;

  name: string;

  category: string;

  location: string;

  description: string;

  images: string[];

  rating: number;

  price: number;

  facilities: string[];

  courts: Court[];
}