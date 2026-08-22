import { describe, expect, it } from 'vitest';
import { buildContactMessage, buildOrderMessage, buildWhatsAppLink } from './whatsapp';

describe('buildOrderMessage', () => {
  const items = [
    { name: 'Red Sneakers', color: 'Red', size: '9', quantity: 2, unit_price: 500, line_total: 1000 },
    { name: 'Cap', color: '', size: '', quantity: 1, unit_price: 200, line_total: 200 },
  ];

  it('uses the first 8 chars of the order id, uppercased, as the ref', () => {
    const message = buildOrderMessage('abcdef1234567890', items, 1200);
    expect(message).toContain('Ref: *ABCDEF12*');
  });

  it('includes a variant line only when color or size is present', () => {
    const message = buildOrderMessage('abcdef1234567890', items, 1200);
    expect(message).toContain('Color: Red · Size: 9');
    expect(message).not.toMatch(/Cap[\s\S]*Color:/);
  });

  it('formats the grand total to 2 decimals', () => {
    const message = buildOrderMessage('abcdef1234567890', items, 1200);
    expect(message).toContain('*Total: ₹1200.00*');
  });
});

describe('buildContactMessage', () => {
  it('omits the phone line when phone is not provided', () => {
    const message = buildContactMessage({ name: 'Jane', email: 'jane@example.com', phone: '', subject: 'Hi', message: 'Question' });
    expect(message).not.toContain('Phone:');
  });

  it('includes the phone line when phone is provided', () => {
    const message = buildContactMessage({ name: 'Jane', email: 'jane@example.com', phone: '9999999999', subject: 'Hi', message: 'Question' });
    expect(message).toContain('Phone: 9999999999');
  });
});

describe('buildWhatsAppLink', () => {
  it('builds a wa.me link with the number when one is provided', () => {
    const link = buildWhatsAppLink('hello world', '918590872362');
    expect(link).toBe('https://wa.me/918590872362?text=hello%20world');
  });

  it('falls back to the contact picker when no number is provided', () => {
    const link = buildWhatsAppLink('hello world');
    expect(link).toBe('https://api.whatsapp.com/send?text=hello%20world');
  });
});
