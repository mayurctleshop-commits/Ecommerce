/// <reference types="vite/client" />
// Shared ambient type declarations for JSDoc-based type-checking.

interface SliderSlide {
  id: string;
  cloudinary_url: string;
  cloudinary_public_id: string;
  title: string | null;
  subtitle: string | null;
  button_text: string | null;
  button_link: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}
//
// This file has no import/export statements, so TypeScript treats it as a
// global script: every type below is usable by name in any JSDoc comment
// across the project with no per-file import needed. Opt a .js/.jsx file
// into checking by adding `// @ts-check` as its first line — nothing here
// changes what ships, since Vite/esbuild strip all type syntax and never
// read this file or tsconfig.json.

interface ProductImage {
  id: string;
  is_primary: boolean;
  sort_order: number;
  media: { id: string; url: string; filename: string } | null;
}

interface Product {
  id: string;
  name: string;
  price: number;
  sale_price: number | null;
  stock_quantity: number;
  description: string | null;
  colors: string | null;
  sizes: string | null;
  category: { id: string; name: string } | null;
  product_images: ProductImage[];
}

interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  unit_price: number;
  quantity: number;
  color: string | null;
  size: string | null;
  line_total: number;
  created_at: string;
}

type OrderStatus = 'pending' | 'confirmed' | 'delivered' | 'cancelled';

interface Order {
  id: string;
  status: OrderStatus;
  total_amount: number;
  created_at: string;
  confirmed_at: string | null;
  cancelled_at: string | null;
  delivered_at: string | null;
  order_items: OrderItem[];
}

interface CartItem {
  key: string;
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

interface AdminSession {
  user: { id: string; email?: string } | null;
}
