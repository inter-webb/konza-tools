'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { findTools } from '@/tools/registry';

/** Matches words to tools as the user types. */
export function ToolFinder() {
  const [question, setQuestion] = useState('');
  const matches = findTools(question);
  const ready = matches.filter((tool) => tool.status === 'ready').slice(0, 3);
  const asked = question.trim().length > 2;

  let answer = '';

  if (asked && matches.length === 0) {
    answer = 'No tool for that yet. Everything we have is below.';
  } else if (asked && matches[0].status !== 'ready') {
    answer = `${matches[0].name} is coming soon.`;
    if (ready.length > 0) answer += ' This may help for now:';
  } else if (asked) {
    answer = 'This should help:';
  }

  return (
    <div className="lg:w-96">
      <input
        aria-label="What do you need to do?"
        autoComplete="off"
        className="h-13 w-full scroll-mt-20 rounded-full border-2 border-control bg-white px-5 text-base text-gray-900 caret-accent outline-none placeholder:text-gray-500 focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/30 [&::-webkit-search-cancel-button]:grayscale"
        enterKeyHint="search"
        placeholder="Try: make a photo smaller"
        type="search"
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        // Leaves room for the answer above a phone's keyboard
        onFocus={({ currentTarget }) => {
          if (window.innerWidth < 1024) {
            currentTarget.scrollIntoView({ block: 'start' });
          }
        }}
      />
      <div role="status">
        {answer && (
          <p key={answer} className="mt-4 animate-rise font-medium">
            {answer}
          </p>
        )}
        {asked && ready.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-2">
            {ready.map((tool) => (
              <li key={tool.id} className="animate-rise">
                <Link
                  className="group flex min-h-11 items-center gap-2 rounded-full bg-cyan px-4 font-semibold text-gray-900 transition-transform active:scale-[0.97]"
                  href={`/${tool.id}`}
                >
                  {tool.name}
                  <ArrowRight
                    aria-hidden
                    className="size-5 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
