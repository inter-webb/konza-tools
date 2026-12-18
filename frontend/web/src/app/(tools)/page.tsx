import { ToolFinder } from '@/components/layout/tool-finder';
import { ToolCard } from '@/components/tools/tool-card';
import { categories, tools } from '@/tools/registry';

const inOrder = categories.map((category) => ({
  ...category,
  ready: tools.filter(
    (tool) => tool.category === category.id && tool.status === 'ready',
  ),
  soon: tools.filter(
    (tool) => tool.category === category.id && tool.status !== 'ready',
  ),
}));

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl lg:p-8">
      <ToolFinder />

      <section className="px-4 pt-8 lg:px-0 lg:pt-10">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">Ready to use</h2>
        <ul className="grid gap-3 md:grid-cols-2 lg:gap-4">
          {inOrder
            .flatMap((category) => category.ready)
            .map((tool, index) => (
              <li key={tool.id}>
                <ToolCard order={index} tool={tool} />
              </li>
            ))}
        </ul>
      </section>

      <section className="px-4 pt-10 pb-12 lg:px-0 lg:pt-12">
        <h2 className="mb-4 text-2xl font-bold text-gray-900">Coming soon</h2>
        <div className="grid gap-6 rounded-2xl bg-gray-200/60 p-5 sm:grid-cols-2 lg:gap-8 lg:p-8">
          {inOrder
            .filter((category) => category.soon.length > 0)
            .map((category) => (
              <div key={category.id}>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {category.name}
                </h3>
                <ul className="space-y-3 text-sm leading-snug text-gray-600">
                  {category.soon.map((tool) => (
                    <li key={tool.id}>
                      <span className="font-semibold text-gray-900">
                        {tool.name}
                      </span>
                      <br />
                      {tool.description}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
