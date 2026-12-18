import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ToolPage } from '@/components/tools/tool-page';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';

describe('Button', () => {
  it('renders a link when given href', () => {
    render(<Button href="/x">Go</Button>);
    expect(screen.getByRole('link', { name: 'Go' })).toHaveAttribute(
      'href',
      '/x',
    );
  });

  it('shows loading text, or the label, while pending', () => {
    const { rerender } = render(
      <Button isPending loadingText="Saving...">
        Save
      </Button>,
    );

    expect(screen.getByText('Saving...')).toBeInTheDocument();
    rerender(<Button isPending>Save</Button>);
    expect(screen.getByText('Save')).toBeInTheDocument();
  });
});

describe('Input', () => {
  it('links its label and shows its error', () => {
    render(
      <Input
        isInvalid
        required
        errorText="Required"
        label="Name"
        name="name"
      />,
    );
    expect(screen.getByLabelText(/Name/)).toBeRequired();
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  it('can be disabled', async () => {
    render(<Input isDisabled label="Name" name="name" />);
    await userEvent.type(screen.getByLabelText('Name'), 'x');
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });
});

it('Card renders all its parts', () => {
  render(
    <Card>
      <CardHeader>
        <CardTitle>Title</CardTitle>
        <CardDescription>About</CardDescription>
      </CardHeader>
      <CardContent>Body</CardContent>
      <CardFooter>Foot</CardFooter>
    </Card>,
  );
  for (const text of ['Title', 'About', 'Body', 'Foot']) {
    expect(screen.getByText(text)).toBeInTheDocument();
  }
});

it('ToolPage refuses a tool that is not registered', () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  expect(() => render(<ToolPage id="nope" />)).toThrow('registry.ts');
});
