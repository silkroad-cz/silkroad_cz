
export type CategoryId = 'all' | 'audio' | 'lighting' | 'furniture' | 'tech' | 'home' | 'art' | 'auto' | 'books' | 'lifestyle' | 'watches';

export interface Product {
  id: string;
  title: string;
  brand?: string; // New field for Brand/Manufacturer
  description: string;
  price: string;
  currency: string;
  imageUrl: string;
  affiliateLink: string;
  tags: string[];
  category: CategoryId;
  createdAt: number;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface CategoryDef {
  id: CategoryId;
  label: string;
  iconPath: string; // SVG path data
}

export interface StaticPage {
  id: string;
  slug: string;
  title: string;
  content: string; // HTML content
  lastUpdated: number;
}

export type UserRole = 'admin' | 'customer';

export interface User {
  id: string;
  email: string;
  name: string;
  password: string; // In a real app, this would be hashed. Here it is simulated.
  role: UserRole;
  wishlist: string[]; // Array of Product IDs
  createdAt: number;
}
