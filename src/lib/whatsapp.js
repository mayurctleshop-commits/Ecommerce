// @ts-check
// No astral-plane emoji (🛍️/📷/🙏, anything needing a UTF-16 surrogate
// pair) anywhere in this file, on purpose: they were arriving in the actual
// WhatsApp message as U+FFFD replacement characters in this environment,
// reproduced consistently across the dev server, a clean HMR-free production
// build, and even an isolated same-context console eval — every step up to
// the browser's own parse of the module was verified byte-correct UTF-8, so
// no fix at the source/build level resolved it. Every character below is
// Basic Multilingual Plane (─, ×, ₹, —, ·, etc.) and has round-tripped
// correctly through encodeURIComponent in every test run this session.
const DIVIDER = '──────────────────';

// Matches the site's other en-IN timestamp formatting (see lib/products.js),
// with time added since — unlike a delivery date — an order reference is
// meaningful down to the minute it was placed.
/**
 * @param {Date} date
 * @returns {string}
 */
function formatOrderTimestamp(date) {
  return date.toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

// `items`/`total` here must come from create_pending_order's return value
// (server-computed), never from the local cart — see lib/orders.js. Each
// item may carry an `imageUrl` (looked up client-side from the product's
// gallery, since the order-creation RPC only returns pricing/variant data)
// — WhatsApp renders a plain image URL as a tappable link with a preview
// thumbnail once the message is sent, which is as close to "attaching a
// photo" as a pre-filled wa.me text message can get.
// Uses WhatsApp's own text formatting (*bold*, _italic_) so it renders
// as a clean receipt in the chat rather than a wall of plain text.
/**
 * @typedef {Object} OrderMessageItem
 * @property {string} name
 * @property {string} [color]
 * @property {string} [size]
 * @property {number} quantity
 * @property {number|string} unit_price
 * @property {number|string} line_total
 * @property {string} [imageUrl]
 */
/**
 * @param {string} orderId
 * @param {OrderMessageItem[]} items
 * @param {number|string} total
 * @returns {string}
 */
export function buildOrderMessage(orderId, items, total) {
  const ref = orderId.slice(0, 8).toUpperCase();

  const itemBlocks = items.map((item, i) => {
    const variantParts = [];
    if (item.color) variantParts.push(`Color: ${item.color}`);
    if (item.size) variantParts.push(`Size: ${item.size}`);
    const variantLine = variantParts.length ? `\n   _${variantParts.join(' · ')}_` : '';
    const unitPrice = Number(item.unit_price).toFixed(2);
    const lineTotal = Number(item.line_total).toFixed(2);
    const imageLine = item.imageUrl ? `\n   Photo: ${item.imageUrl}` : '';
    return `${i + 1}. *${item.name}*${variantLine}\n   ${item.quantity} × ₹${unitPrice} = *₹${lineTotal}*${imageLine}`;
  });

  return [
    '*NEW ORDER — MAYURESHOPS*',
    `Ref: *${ref}*`,
    `Placed: ${formatOrderTimestamp(new Date())}`,
    DIVIDER,
    itemBlocks.join('\n\n'),
    DIVIDER,
    `*Total: ₹${Number(total).toFixed(2)}*`,
    '',
    'Please confirm product availability and delivery timeline.',
    'Thank you for shopping with Mayureshops!',
  ].join('\n');
}

// Phone is optional on the contact form, so its line is only included when
// the customer actually filled it in — no dangling "Phone: " line otherwise.
/**
 * @param {{ name: string, email: string, phone?: string, subject: string, message: string }} contact
 * @returns {string}
 */
export function buildContactMessage({ name, email, phone, subject, message }) {
  const lines = ['Hello, I have a question from the website.', '', `Name: ${name}`, `Email: ${email}`];
  if (phone) lines.push(`Phone: ${phone}`);
  lines.push(`Subject: ${subject}`, '', 'Message:', message);
  return lines.join('\n');
}

/**
 * @param {string} message
 * @param {string} [number]
 * @returns {string}
 */
export function buildWhatsAppLink(message, number) {
  const encoded = encodeURIComponent(message);
  if (number) {
    return `https://wa.me/${number}?text=${encoded}`;
  }
  // No business number configured — opens WhatsApp's contact picker instead.
  return `https://api.whatsapp.com/send?text=${encoded}`;
}
