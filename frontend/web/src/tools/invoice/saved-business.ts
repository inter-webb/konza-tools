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
    return { ...noBusiness, ...JSON.parse(saved) };
  } catch {
    return noBusiness;
  }
}

/** Keeps the details on this device, or removes them when given null. */
export function saveBusiness(business: Business | null): void {
  try {
    if (business) localStorage.setItem(KEY, JSON.stringify(business));
    else localStorage.removeItem(KEY);
  } catch {
    // storage is blocked: the user types the details again next time
  }
}
