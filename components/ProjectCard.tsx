interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  imagePrompt?: string;
  imageSrc?: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  imagePrompt,
  imageSrc,
}: ProjectCardProps) {
  return (
    <article
      className="group relative h-full flex flex-col overflow-hidden rounded-lg bg-[var(--foreground)]/5"
    >
      {/* Image Area - 16:9 aspect ratio */}
      <div className="relative aspect-video w-full overflow-hidden bg-[var(--foreground)]/10">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <p className="text-center text-xs text-[var(--muted)] leading-relaxed">
              {imagePrompt}
            </p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="mb-2 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
          {title}
        </h3>
        <p className="text-sm text-[var(--muted)] line-clamp-2">
          {description}
        </p>
        <div className="flex-grow" />
        <div className="flex flex-wrap justify-start gap-2 mt-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--foreground)]/10 px-3 py-1 text-xs font-medium text-[var(--foreground)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
