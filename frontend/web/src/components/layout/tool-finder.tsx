'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { type CSSProperties, useState } from 'react';

import { gearPath } from '@/components/layout/logo';
import { paymentsOn } from '@/lib/payments';
import { findTools } from '@/tools/registry';

/** The top of the home page. Matches words to tools as the user types. */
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
    <section
      className="relative overflow-hidden bg-accent px-4 pt-7 pb-6 text-white lg:rounded-3xl lg:px-8 lg:py-10"
      style={{ '--focus': '#ffb21a' } as CSSProperties}
    >
      {/* The gear turns one tooth for each letter typed */}
      <svg
        aria-hidden
        className="absolute -top-12 -right-14 size-40 sm:size-52 lg:-top-8 lg:-right-12 lg:size-72"
        viewBox="9 0 39 39"
      >
        <path
          className="gear fill-sun"
          d={`${gearPath}M22.5 19.5a6 6 0 1 0 12 0a6 6 0 1 0-12 0Z`}
          fillRule="evenodd"
          style={{ transform: `rotate(${question.length * 45}deg)` }}
        />
      </svg>

      <div className="relative max-w-lg">
        <h1 className="max-w-[10ch] text-4xl leading-none font-extrabold lg:max-w-none lg:text-5xl">
          What needs fixing?
        </h1>
        <p className="mt-3 max-w-[34ch] text-white/90">
          Photos and PDFs, sorted on your device. Your files never leave it.{' '}
          {paymentsOn() ? 'Pay only when you use it.' : 'Free for now.'}
        </p>
        <input
          aria-label="What do you need to do?"
          autoComplete="off"
          className="mt-5 h-13 w-full rounded-xl border-0 bg-white px-4 text-base text-gray-900 caret-accent outline-none placeholder:text-gray-600 [&::-webkit-search-cancel-button]:grayscale focus-visible:ring-4 focus-visible:ring-sun"
          enterKeyHint="search"
          placeholder="Try: make a photo smaller"
          type="search"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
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
                    className="group flex min-h-11 items-center gap-2 rounded-xl bg-sun px-4 font-semibold text-gray-900 transition-transform active:scale-[0.97]"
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
    </section>
  );
}
