'use client';

import { Plus, X } from 'lucide-react';
import {
  type ChangeEvent,
  type FormEvent,
  useState,
  useSyncExternalStore,
} from 'react';

import { ChoicePicker } from '@/components/tools/choice-picker';
import { ErrorMessage } from '@/components/tools/error-message';
import { type PdfOutput, PdfResult } from '@/components/tools/pdf-result';
import { ToolPage } from '@/components/tools/tool-page';
import { Working } from '@/components/tools/working';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import {
  type Business,
  checkInvoice,
  formatMoney,
  InvoiceError,
  type InvoiceForm,
  type Item,
  type Kind,
  kinds,
  lineAmount,
} from './check-invoice';
import { drawInvoice } from './draw-invoice';
import {
  noBusiness,
  readBusiness,
  saveBusiness,
  savedBusiness,
} from './saved-business';

const options = (Object.keys(kinds) as Kind[]).map((value) => ({
  value,
  label: kinds[value].label,
}));

const emptyItem: Item = { description: '', quantity: '1', price: '' };

const emptyForm: InvoiceForm = {
  kind: 'invoice',
  business: noBusiness,
  customer: '',
  customerDetails: '',
  number: '',
  date: '',
  until: '',
  items: [emptyItem],
  note: '',
};

/** Today on this device, as YYYY-MM-DD. */
function today() {
  const now = new Date();
  const pad = (part: number) => String(part).padStart(2, '0');

  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const never = () => () => {};
const nothing = () => '';

export function Invoice() {
  // Read after the page loads: the server knows neither of these
  const saved = useSyncExternalStore(never, savedBusiness, nothing);
  const currentDate = useSyncExternalStore(never, today, nothing);
  const [edits, setEdits] = useState<Partial<InvoiceForm>>({});
  const [remember, setRemember] = useState(true);
  const [output, setOutput] = useState<PdfOutput | null>(null);
  const [error, setError] = useState('');
  const [isWorking, setIsWorking] = useState(false);

  const form: InvoiceForm = {
    ...emptyForm,
    business: readBusiness(saved),
    date: currentDate,
    ...edits,
  };
  const { label, until } = kinds[form.kind];
  const amounts = form.items.map(lineAmount);
  const total = amounts.reduce<bigint>(
    (sum, amount) => sum + (amount ?? BigInt(0)),
    BigInt(0),
  );

  const change = (next: Partial<InvoiceForm>) => {
    setEdits((previous) => ({ ...previous, ...next }));
    setOutput(null);
    setError('');
  };
  const changeItem = (index: number, next: Partial<Item>) =>
    change({
      items: form.items.map((item, i) =>
        i === index ? { ...item, ...next } : item,
      ),
    });

  const field = (
    key: 'customer' | 'customerDetails' | 'number' | 'date' | 'until',
  ) => ({
    name: key,
    value: form[key],
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      change({ [key]: event.target.value }),
  });
  const businessField = (key: keyof Business) => ({
    name: `business-${key}`,
    value: form.business[key],
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      change({ business: { ...form.business, [key]: event.target.value } }),
  });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setOutput(null);
    setError('');
    setIsWorking(true);
    try {
      const result = await drawInvoice(checkInvoice(form));
      const number = form.number.trim().replace(/[^\p{L}\p{N}]+/gu, '-');

      saveBusiness(remember ? form.business : null);
      setOutput({ ...result, name: `${form.kind}-${number}.pdf` });
    } catch (reason) {
      setError(
        reason instanceof InvoiceError
          ? reason.message
          : 'Could not make the PDF. Check your connection and try again.',
      );
    }
    setIsWorking(false);
  };

  return (
    <ToolPage id="invoice">
      <form onSubmit={handleSubmit}>
        <fieldset className="space-y-5" disabled={isWorking}>
          <Card className="space-y-4 p-4">
            <ChoicePicker
              legend="What do you need?"
              name="kind"
              options={options}
              value={form.kind}
              onChange={(kind) => change({ kind })}
            />
            {form.kind !== 'quotation' && (
              <p className="text-sm text-gray-600">
                This is not a tax invoice, so it has no VAT. If your business is
                registered for VAT, use ZRA Smart Invoice. Not sure? Ask ZRA.
              </p>
            )}
          </Card>

          <Card className="space-y-4 p-4">
            <h2 className="text-lg font-bold">Your business</h2>
            <Input
              required
              autoComplete="organization"
              label="Business name"
              maxLength={80}
              {...businessField('name')}
            />
            <Input
              autoComplete="tel"
              inputMode="tel"
              label="Phone"
              maxLength={40}
              {...businessField('phone')}
            />
            <Input
              autoComplete="street-address"
              label="Address"
              maxLength={200}
              {...businessField('address')}
            />
            <Input
              autoComplete="off"
              inputMode="numeric"
              label="TPIN, if you have one"
              maxLength={20}
              {...businessField('tpin')}
            />
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input
                checked={remember}
                className="size-5 shrink-0 accent-accent"
                type="checkbox"
                onChange={(event) => setRemember(event.target.checked)}
              />
              Remember my business on this device
            </label>
          </Card>

          <Card className="space-y-4 p-4">
            <h2 className="text-lg font-bold">Customer</h2>
            <Input
              required
              autoComplete="off"
              label="Customer name"
              maxLength={80}
              {...field('customer')}
            />
            <Input
              autoComplete="off"
              label="Phone or address"
              maxLength={200}
              {...field('customerDetails')}
            />
          </Card>

          <Card className="space-y-4 p-4">
            <h2 className="text-lg font-bold">Details</h2>
            <Input
              required
              autoComplete="off"
              label={`${label} number`}
              maxLength={30}
              placeholder="001"
              {...field('number')}
            />
            <Input required label="Date" type="date" {...field('date')} />
            {until && <Input label={until} type="date" {...field('until')} />}
          </Card>

          <Card className="space-y-4 p-4">
            <h2 className="text-lg font-bold">Items</h2>
            <ol className="divide-y">
              {form.items.map((item, index) => {
                const amount = amounts[index];
                const name = `item-${index + 1}`;

                return (
                  <li
                    key={index}
                    aria-label={`Item ${index + 1}`}
                    className="space-y-3 py-4 first:pt-0"
                  >
                    <div className="flex items-end gap-1">
                      <Input
                        required
                        autoComplete="off"
                        label={`Item ${index + 1}`}
                        maxLength={200}
                        name={`${name}-description`}
                        placeholder="What you sell or do"
                        value={item.description}
                        onChange={(event) =>
                          changeItem(index, { description: event.target.value })
                        }
                      />
                      {form.items.length > 1 && (
                        <Button
                          aria-label={`Remove item ${index + 1}`}
                          className="h-12 w-11 min-w-0 shrink-0 p-0"
                          variant="ghost"
                          onClick={() =>
                            change({
                              items: form.items.filter((_, i) => i !== index),
                            })
                          }
                        >
                          <X className="size-5" />
                        </Button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Input
                        required
                        autoComplete="off"
                        inputMode="decimal"
                        label="Quantity"
                        name={`${name}-quantity`}
                        value={item.quantity}
                        onChange={(event) =>
                          changeItem(index, { quantity: event.target.value })
                        }
                      />
                      <Input
                        required
                        autoComplete="off"
                        inputMode="decimal"
                        label="Price each (K)"
                        name={`${name}-price`}
                        placeholder="0.00"
                        value={item.price}
                        onChange={(event) =>
                          changeItem(index, { price: event.target.value })
                        }
                      />
                    </div>
                    {amount !== null && (
                      <p className="text-right text-sm text-gray-600 tabular-nums">
                        {formatMoney(amount)}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
            <Button
              className="w-full gap-2"
              variant="outline"
              onClick={() => change({ items: [...form.items, emptyItem] })}
            >
              <Plus aria-hidden className="size-5" />
              Add an item
            </Button>
            <p className="flex flex-wrap justify-between gap-x-4 text-lg font-bold tabular-nums">
              <span>{kinds[form.kind].total}</span>
              <span>{formatMoney(total)}</span>
            </p>
          </Card>

          <Card className="p-4">
            <label
              className="mb-0.5 block pl-1 text-sm font-medium text-gray-700"
              htmlFor="note"
            >
              Note
            </label>
            <textarea
              className="block w-full rounded-xl border-2 border-control bg-white px-3 py-2 text-base text-gray-900 caret-accent placeholder:text-gray-500 focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-hidden"
              id="note"
              maxLength={600}
              placeholder={
                form.kind === 'receipt'
                  ? 'Such as: paid in cash'
                  : 'Such as: how to pay you'
              }
              rows={3}
              value={form.note}
              onChange={(event) => change({ note: event.target.value })}
            />
          </Card>

          <Button className="w-full" type="submit">
            {isWorking ? <Working /> : `Make the ${label.toLowerCase()}`}
          </Button>
        </fieldset>
      </form>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      {output && <PdfResult output={output} />}
    </ToolPage>
  );
}
