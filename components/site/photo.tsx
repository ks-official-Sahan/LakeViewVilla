import { Img as Image } from "@/components/site/img";

const SRC = (name: string) => `/villa/optimized/${name}.webp`;

// A photograph in a frame. `plate` paints a name onto it; nothing sits under it.
export function Photo({
  name,
  alt,
  sizes,
  className = "",
  plate,
  priority,
}: {
  name: string;
  alt: string;
  sizes: string;
  className?: string;
  plate?: string;
  priority?: boolean;
}) {
  return (
    <div data-p className={`photo ${className}`}>
      <Image src={SRC(name)} alt={alt} fill sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} />
      {plate && <span className="plate">{plate}</span>}
    </div>
  );
}
