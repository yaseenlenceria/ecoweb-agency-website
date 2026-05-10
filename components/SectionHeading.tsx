export function SectionHeading({
  eyebrow,
  title,
  copy,
  center = false
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto mb-14 max-w-4xl text-center" : "mb-14 max-w-4xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {copy ? <p className="soft-text mt-6 max-w-2xl text-lg leading-8">{copy}</p> : null}
    </div>
  );
}
