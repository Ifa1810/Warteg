export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'makanan' | 'minuman';
  subCategory: string;
  image: string;
}

export type MenuCategory = {
  id: string;
  label: string;
};