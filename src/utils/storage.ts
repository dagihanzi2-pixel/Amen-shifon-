import { DEFAULT_ORDERS, DEFAULT_PRODUCTS, FALLBACK_DRESS_VISUALS } from '../data/amenChiffonData';
import type { CustomerUser, Order, Product } from '../types/store';

const PRODUCTS_KEY = 'amen_products_v6';
const PREVIOUS_PRODUCTS_KEY = 'amen_products_v5';
const ORDERS_KEY = 'amen_orders_clean';
const USER_KEY = 'amen_customer_user';

export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const valid = parsed.filter(
          (p): p is Product =>
            Boolean(p) &&
            typeof p.image === 'string' &&
            (p.image.startsWith('data:image') ||
              p.image.startsWith('http') ||
              p.image.startsWith('/assets/'))
        );
        if (valid.length > 0) {
          return valid;
        }
      }
    }

    const prevRaw = localStorage.getItem(PREVIOUS_PRODUCTS_KEY);
    if (prevRaw) {
      const prevParsed = JSON.parse(prevRaw);
      if (Array.isArray(prevParsed)) {
        const customUploaded = prevParsed.filter(
          (p): p is Product =>
            Boolean(p) &&
            typeof p.id === 'number' &&
            p.id > 1000 &&
            typeof p.image === 'string' &&
            (p.image.startsWith('data:image') ||
              p.image.startsWith('http') ||
              p.image.startsWith('/assets/'))
        );
        if (customUploaded.length > 0) {
          const merged = [...customUploaded, ...DEFAULT_PRODUCTS];
          localStorage.setItem(PRODUCTS_KEY, JSON.stringify(merged));
          return merged;
        }
      }
    }
  } catch {
    // Fallback to defaults if stored JSON is invalid
  }
  return [...DEFAULT_PRODUCTS];
}

export function saveProducts(products: Product[]): { ok: boolean; items: Product[] } {
  try {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    return { ok: true, items: products };
  } catch {
    try {
      const trimmed = products.map((item, idx) => {
        if (idx > 14 && item.image.startsWith('data:image/jpeg')) {
          return {
            ...item,
            image: FALLBACK_DRESS_VISUALS[idx % FALLBACK_DRESS_VISUALS.length],
          };
        }
        return item;
      });
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(trimmed));
      return { ok: true, items: trimmed };
    } catch {
      return { ok: false, items: products };
    }
  }
}

export function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to default orders
  }
  return [...DEFAULT_ORDERS];
}

export function saveOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota warnings on secondary key
  }
}

export function loadCustomerUser(): CustomerUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (raw) {
      return JSON.parse(raw) as CustomerUser;
    }
  } catch {
    // Ignore
  }
  return null;
}

export function saveCustomerUser(user: CustomerUser | null): void {
  try {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  } catch {
    // Ignore
  }
}

export function optimizeImageDataUrl(
  dataUrl: string,
  maxWidth = 850,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve) => {
    if (!dataUrl || !dataUrl.startsWith('data:image')) {
      resolve(dataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      let width = img.width;
      let height = img.height;
      if (width > maxWidth) {
        height = Math.round((height * maxWidth) / width);
        width = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      try {
        const compressed = canvas.toDataURL('image/jpeg', quality);
        resolve(compressed.length < dataUrl.length ? compressed : dataUrl);
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}
