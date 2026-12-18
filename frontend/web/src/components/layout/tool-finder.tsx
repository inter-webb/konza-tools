'use client';

import { MessageCircle, Send, X } from 'lucide-react';
import { type FormEvent, useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { findTools, type Tool, tools } from '@/tools/registry';

type Message = { from: 'user' | 'konza'; text: string; tools?: Tool[] };

const ready = (list: Tool[]) => list.filter((tool) => tool.status === 'ready');

function reply(question: string): Message {
  const matches = findTools(question);
  const usable = ready(matches);

  if (usable.length > 0) {
    return { from: 'konza', text: 'This should help:', tools: usable };
  }
  if (matches.length > 0) {
    return {
      from: 'konza',
      text: `${matches[0].name} is coming soon. These work today:`,
      tools: ready(tools),
    };
  }

  return {
    from: 'konza',
    text: 'I could not match that to a tool. These work today:',
    tools: ready(tools),
  };
}

/** Matches words to tools. It is a search box, not AI. */
export function ToolFinder() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { from: 'konza', text: 'What do you need to get done?' },
  ]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const question = input.trim();

    if (!question) return;
    setMessages((previous) => [
      ...previous,
      { from: 'user', text: question },
      reply(question),
    ]);
    setInput('');
  };

  if (!open) {
    return (
      <Button
        aria-label="Find a tool"
        className="fixed bottom-6 right-6 z-30 h-14 w-14 min-w-0 rounded-full"
        onClick={() => setOpen(true)}
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed inset-x-4 bottom-4 z-30 flex h-[28rem] flex-col shadow-2xl sm:left-auto sm:right-6 sm:w-96">
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="font-semibold">Find a tool</h2>
        <Button
          aria-label="Close tool finder"
          size="sm"
          variant="ghost"
          onClick={() => setOpen(false)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div aria-live="polite" className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={message.from === 'user' ? 'text-right' : ''}
          >
            <p
              className={`inline-block rounded-lg p-3 text-sm ${
                message.from === 'user'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              {message.text}
            </p>
            {message.tools && (
              <div className="mt-2 flex flex-wrap gap-2">
                {message.tools.map((tool) => (
                  <Button
                    key={tool.id}
                    href={`/${tool.id}`}
                    size="sm"
                    variant="outline"
                  >
                    {tool.name}
                  </Button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <form className="flex gap-2 border-t p-4" onSubmit={handleSubmit}>
        <Input
          aria-label="What do you need?"
          placeholder="Make a photo smaller..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <Button
          aria-label="Search"
          className="min-w-0"
          isDisabled={!input.trim()}
          type="submit"
        >
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </Card>
  );
}
