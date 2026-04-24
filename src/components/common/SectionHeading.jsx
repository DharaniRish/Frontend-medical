const SectionHeading = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : ''}>
    {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-700">{eyebrow}</p> : null}
    <h2 className="section-title mt-3">{title}</h2>
    {description ? <p className="section-copy mt-4">{description}</p> : null}
  </div>
);

export default SectionHeading;
