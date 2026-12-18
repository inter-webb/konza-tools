import { ToolCard } from '@/components/tools/tool-card';
import { categories, tools } from '@/tools/registry';

export default function HomePage() {
  return (
    <div className="p-4 lg:p-8">
      <h1 className="text-2xl font-bold text-gray-900">Konza tools</h1>
      <p className="mb-8 mt-2 text-gray-600">
        Sort it. Pay only when you use it. Your files stay on your device, and
        everything is gone when you leave the page.
      </p>

      {categories.map((category) => (
        <section
          key={category.id}
          className="mb-10 scroll-mt-4"
          id={category.id}
        >
          <h2 className="mb-4 text-lg font-semibold text-gray-900">
            {category.name}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tools
              .filter((tool) => tool.category === category.id)
              .sort(
                (a, b) =>
                  Number(b.status === 'ready') - Number(a.status === 'ready'),
              )
              .map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
