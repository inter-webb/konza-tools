export const kinds = {
  invoice: {
    label: 'Invoice',
    to: 'Bill to',
    until: 'Due date',
    total: 'Total due',
  },
  quotation: {
    label: 'Quotation',
    to: 'Quotation for',
    until: 'Valid until',
    total: 'Total',
  },
  receipt: {
    label: 'Receipt',
    to: 'Received from',
    until: null,
    total: 'Total paid',
  },
} as const;

export type Kind = keyof typeof kinds;

export type Business = {
  name: string;
  phone: string;
  address: string;
  tpin: string;
};

export type Item = { description: string; quantity: string; price: string };

/** What the user typed. */
export type InvoiceForm = {
  kind: Kind;
  business: Business;
  customer: string;
  customerDetails: string;
  number: string;
  /** Dates are YYYY-MM-DD. */
  date: string;
  until: string;
  items: Item[];
  note: string;
};

/** The same, with amounts worked out. Money is in ngwee, so it stays exact. */
export type CheckedInvoice = Omit<InvoiceForm, 'items'> & {
  items: {
    description: string;
    quantity: string;
    price: bigint;
    amount: bigint;
  }[];
  total: bigint;
};

/** A problem the user can put right. */
export class InvoiceError extends Error {}

/** "1,500.5" with 2 decimals becomes 150050. Null when it is not a number. */
function readDecimal(text: string, decimals: number): bigint | null {
  const match = text
    .trim()
    .match(/^(\d{1,7}|\d{1,3}(?:,\d{3}){1,2})(?:\.(\d+))?$/);

  if (!match || (match[2] ?? '').length > decimals) return null;

  return BigInt(
    match[1].replaceAll(',', '') + (match[2] ?? '').padEnd(decimals, '0'),
  );
}

/** What a line costs in ngwee, or null when a number is missing or wrong. */
export function lineAmount({ quantity, price }: Item): bigint | null {
  const count = readDecimal(quantity, 3);
  const each = readDecimal(price.replace(/^\s*K\s*/i, ''), 2);

  if (!count || each === null) return null;

  // Quantity is in thousandths; adding half of that rounds to the nearest
  return (count * each + BigInt(500)) / BigInt(1000);
}

/** 150050 becomes "K1,500.50". */
export function formatMoney(ngwee: bigint): string {
  const digits = ngwee.toString().padStart(3, '0');
  const kwacha = digits.slice(0, -2).replace(/\B(?=(\d{3})+$)/g, ',');

  return `K${kwacha}.${digits.slice(-2)}`;
}

/** 2026-12-18 becomes "18 December 2026". */
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

const MAX_TOTAL = BigInt(99_999_999_999); // what fits in the amount column

/** Works out the amounts, or throws an InvoiceError that says what to fix. */
export function checkInvoice(form: InvoiceForm): CheckedInvoice {
  if (!kinds[form.kind].until) form = { ...form, until: '' };
  if (form.until && form.until < form.date) {
    throw new InvoiceError(
      `${kinds[form.kind].until} is before the date of the document.`,
    );
  }

  let total = BigInt(0);
  const items = form.items.map((item, index) => {
    const amount = lineAmount(item);

    if (amount === null) {
      throw new InvoiceError(
        `Item ${index + 1}: check the quantity and price. Write numbers such as 2 and 1500.50.`,
      );
    }
    total += amount;

    return {
      description: item.description,
      quantity: item.quantity.trim(),
      price: lineAmount({ ...item, quantity: '1' })!,
      amount,
    };
  });

  if (total > MAX_TOTAL) throw new InvoiceError('The total is too large.');

  return { ...form, items, total };
}
