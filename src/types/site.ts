export interface MenuItem {
  name: string;
  price: string;
  description: string;
  image: string;
  width: number;
  height: number;
}

export interface MenuCategory {
  key: string;
  title: string;
  items: MenuItem[];
}

export interface MenuData {
  tabs: { key: string; label: string }[];
  categories: MenuCategory[];
}
