import { type LucideIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

const MOST = 4;

function Photo({
  file,
  icon: Icon,
  isAlone,
}: {
  file: File;
  icon: LucideIcon;
  isAlone: boolean;
}) {
  const image = useRef<HTMLImageElement>(null);
  const [isBroken, setIsBroken] = useState(false);

  useEffect(() => {
    const url = URL.createObjectURL(file);

    if (image.current) image.current.src = url;

    return () => URL.revokeObjectURL(url);
  }, [file]);

  // Some browsers cannot show every photo, such as HEIC from an iPhone
  if (isBroken) {
    return (
      <span
        className={cn(
          'grid place-items-center',
          !isAlone && 'size-14 sm:size-20',
        )}
      >
        <Icon className="size-10 text-accent" />
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- local object URL
    <img
      ref={image}
      alt=""
      className={cn(
        'rounded-xl',
        isAlone
          ? 'h-48 max-w-full object-contain sm:h-64'
          : 'size-14 object-cover sm:size-20',
      )}
      onError={() => setIsBroken(true)}
    />
  );
}

/** The chosen photos: one large, or a row of small ones. */
export function PhotoPreview({
  photos,
  icon,
}: {
  photos: File[];
  /** Shown for a photo that the browser cannot show. */
  icon: LucideIcon;
}) {
  // Only a few, because phones run out of memory on many large photos
  const shown = photos.length > MOST ? photos.slice(0, MOST - 1) : photos;
  const more = photos.length - shown.length;

  return (
    <div aria-hidden className="flex max-w-full justify-center gap-2">
      {shown.map((file, index) => (
        <Photo
          key={`${index} ${file.name} ${file.size} ${file.lastModified}`}
          file={file}
          icon={icon}
          isAlone={photos.length === 1}
        />
      ))}
      {more > 0 && (
        <span className="grid size-14 place-items-center rounded-xl bg-white font-semibold text-gray-900 sm:size-20">
          +{more}
        </span>
      )}
    </div>
  );
}
