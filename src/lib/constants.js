export const LOW_STOCK_THRESHOLD = 5;
export const PRODUCTS_PAGE_SIZE = 20;
// Order cards are taller/denser than product cards (line items, status,
// action buttons), so a smaller page size reads better in the admin list.
export const ORDERS_PAGE_SIZE = 10;

// Business WhatsApp number (digits only, with country code, no "+" or
// spaces) — used to deep-link cart checkout and the site's WhatsApp icons
// straight to this chat. Not a secret: it's meant to be public so customers
// can message it, so it's fine as a plain frontend constant.
export const WHATSAPP_NUMBER = '917907952536';

// Public contact details shown on the site (footer, etc). Same not-a-secret
// reasoning as WHATSAPP_NUMBER above — these are meant to be seen.
export const CONTACT_PHONE_DISPLAY = '+91 79079 52536';
export const CONTACT_EMAIL = 'mayur.ctl.eshop@gmail.com';

export const CART_STORAGE_KEY = 'ecom_cart_v1';
