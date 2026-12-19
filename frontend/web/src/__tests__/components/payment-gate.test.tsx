import { act, fireEvent, render, screen } from '@testing-library/react';

import { PaymentGate } from '@/components/payment/payment-gate';
import { UnusedPayment } from '@/components/payment/unused-payment';
import { DownloadButton } from '@/components/tools/download-button';
import {
  getPaymentStatus,
  getPrice,
  PaymentRefused,
  savedReference,
  saveReference,
  startPayment,
} from '@/lib/payments';

vi.mock('@/lib/files', () => ({ downloadBlob: vi.fn() }));
vi.mock('@/lib/payments', async (original) => ({
  ...(await original<typeof import('@/lib/payments')>()),
  getPrice: vi.fn(),
  startPayment: vi.fn(),
  getPaymentStatus: vi.fn(),
}));

const wait = (ms = 0) => act(() => vi.advanceTimersByTimeAsync(ms));
const click = async (name: string | RegExp) => {
  fireEvent.click(screen.getByRole('button', { name }));
  await wait();
};
const downloadButton = () =>
  screen.queryByRole('button', { name: 'Download a.pdf' });

async function open() {
  render(
    <>
      <UnusedPayment />
      <PaymentGate>
        <DownloadButton blob={new Blob()} name="a.pdf" />
      </PaymentGate>
    </>,
  );
  await wait();
}

async function pay() {
  fireEvent.change(screen.getByLabelText(/Mobile money number/), {
    target: { value: '0971234567' },
  });
  await click('Pay with mobile money');
}

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubEnv('NEXT_PUBLIC_API_URL', 'https://api.example');
  vi.mocked(getPrice).mockReset().mockResolvedValue('5');
  vi.mocked(startPayment).mockReset().mockResolvedValue();
  vi.mocked(getPaymentStatus).mockReset().mockResolvedValue('pending');
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  localStorage.clear();
});

it('downloads are free when payments are off', async () => {
  vi.stubEnv('NEXT_PUBLIC_API_URL', '');
  await open();
  expect(downloadButton()).toBeInTheDocument();
});

it('shows the price, takes the payment, then unlocks one use', async () => {
  await open();
  expect(screen.getByText('Pay K5 to download')).toBeInTheDocument();
  expect(downloadButton()).toBeNull();

  await pay();
  const reference = savedReference();

  expect(startPayment).toHaveBeenCalledWith(reference, '0971234567', '5');
  expect(screen.getByRole('status')).toHaveTextContent('Approve the prompt');
  expect(downloadButton()).toBeNull();

  vi.mocked(getPaymentStatus).mockResolvedValue('paid');
  await wait(5000);
  expect(getPaymentStatus).toHaveBeenLastCalledWith(reference);
  expect(savedReference()).toBe(reference);
  expect(screen.getByText(/not used yet/)).toBeInTheDocument();

  const dialog = screen.getByRole('dialog', { name: 'Payment approved' });

  expect(dialog).toHaveAttribute('open');
  expect(dialog).toHaveTextContent(reference!);
  await click('Continue');
  expect(dialog).not.toHaveAttribute('open');

  await click('Download a.pdf');
  expect(savedReference()).toBeNull();
  expect(screen.queryByText(/not used yet/)).toBeNull();
  // The same result can be saved again
  expect(downloadButton()).toBeInTheDocument();
});

it('finds a payment again after the page was closed', async () => {
  saveReference('konza-old');
  vi.mocked(getPaymentStatus).mockResolvedValue('paid');
  await open();
  expect(getPaymentStatus).toHaveBeenCalledWith('konza-old');
  expect(screen.getByRole('dialog')).toHaveAttribute('open');
  expect(downloadButton()).toBeInTheDocument();
  expect(startPayment).not.toHaveBeenCalled();
});

it('saves the reference before the prompt is sent', async () => {
  vi.mocked(startPayment).mockImplementation(async (reference) => {
    expect(savedReference()).toBe(reference);
  });
  await open();
  await pay();
  expect(startPayment).toHaveBeenCalled();
});

it('lets the user try again after a failed payment', async () => {
  vi.mocked(getPaymentStatus).mockResolvedValue('failed');
  await open();
  await pay();
  expect(screen.getByRole('alert')).toHaveTextContent('did not go through');
  expect(savedReference()).toBeNull();
  expect(downloadButton()).toBeNull();
});

it('shows why a payment was refused, and forgets it', async () => {
  vi.mocked(startPayment).mockRejectedValue(new PaymentRefused('Bad number.'));
  await open();
  await pay();
  expect(screen.getByRole('alert')).toHaveTextContent('Bad number.');
  expect(savedReference()).toBeNull();
  expect(getPrice).toHaveBeenCalledTimes(2);
});

it('does not charge when the reference cannot be saved', async () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('blocked');
  });
  await open();
  await pay();
  expect(screen.getByRole('alert')).toHaveTextContent('blocks storage');
  expect(startPayment).not.toHaveBeenCalled();
});

it('waits for a payment that is not known yet, but not for ever', async () => {
  vi.mocked(getPaymentStatus).mockResolvedValue('not_found');
  await open();
  await pay();
  expect(screen.getByRole('status')).toBeInTheDocument();
  await wait(25_000);
  expect(screen.getByRole('alert')).toHaveTextContent('did not go through');
});

it('keeps a slow payment, and offers a new check or a new start', async () => {
  vi.mocked(getPaymentStatus).mockRejectedValue(new Error('offline'));
  await open();
  await pay();
  await wait(180_000);
  const reference = savedReference();

  expect(reference).not.toBeNull();
  expect(screen.getByText(reference!)).toBeInTheDocument();
  expect(
    screen.getByRole('link', { name: 'support@inter-webb.com' }),
  ).toBeInTheDocument();

  await click('Check again');
  expect(screen.getByRole('status')).toHaveTextContent('Checking');
  await wait(180_000);
  await click(/Start again/);
  expect(savedReference()).toBeNull();
  expect(screen.getByText('Pay K5 to download')).toBeInTheDocument();
});

it('can ask for the price again', async () => {
  vi.mocked(getPrice).mockRejectedValueOnce(new Error('offline'));
  await open();
  expect(screen.getByRole('alert')).toHaveTextContent('not available');
  await click('Try again');
  expect(screen.getByText('Pay K5 to download')).toBeInTheDocument();
});

it('stops checking when the page closes', async () => {
  saveReference('konza-old');
  const { unmount } = render(<PaymentGate>done</PaymentGate>);

  await wait();
  unmount();
  await wait(20_000);
  expect(getPaymentStatus).toHaveBeenCalledTimes(1);
});
