import { SmartImage } from './SmartImage';
import { cn } from '@/lib/utils';

export function ThumbnailCard({ item, onClick, className }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Open ${item.title || 'thumbnail'}`}
      onClick={() => onClick?.(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.(item);
        }
      }}
      className={cn(
        'relative aspect-[345/189] w-full cursor-pointer select-none overflow-hidden bg-ink outline-none focus-visible:ring-2 focus-visible:ring-ink/40',
        className
      )}
    >
      <SmartImage
        src={item.image}
        alt={item.title || 'Video thumbnail'}
        className="h-full w-full object-cover"
        containerClassName="h-full w-full"
        placeholderLabel={item.title}
      />
    </div>
  );
}

export default ThumbnailCard;
