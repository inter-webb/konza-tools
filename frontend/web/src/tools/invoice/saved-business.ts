import type { Business } from './check-invoice';

const KEY = 'konza-business';

export const noBusiness: Business = {
  name: '',
  phone: '',
  address: '',
  tpin: '',
};

/** The saved text, so that React can compare it. Empty when there is none. */
export function savedBusiness(): string {
  try {
    return localStorage.getItem(KEY) ?? '';
  } catch {
    return ''; // storage is blocked
  }
}

export function readBusiness(saved: string): Business {
  try {
    // Older versions saved the phone number too
    return { ...noBusiness, ...JSON.parse(saved), phone: '' };
  } catch {
    return noBusiness;
  }
}

/**
 * Keeps the details on this device, but never the phone number. Removes them
 * when given null.
 */
export function saveBusiness(business: Business | null): void {
  try {
    if (business) {
      const { name, address, tpin } = business;

      localStorage.setItem(KEY, JSON.stringify({ name, address, tpin }));
    } else localStorage.removeItem(KEY);
  } catch {
    // storage is blocked: the user types the details again next time
  }
}
