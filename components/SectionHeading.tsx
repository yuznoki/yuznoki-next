type SectionHeadingProps = {
  title: string;
  chip?: string;
  sub?: string;
  id?: string;
};

export default function SectionHeading({
  title,
  chip,
  sub,
  id,
}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      {chip && (
        <span className="section-heading__chip">
          {chip}
        </span>
      )}

      <h2
        id={id}
        className="section-heading__title"
      >
        {title}
      </h2>

      {sub && (
        <p className="section-heading__sub">
          {sub}
        </p>
      )}
    </header>
  );
}