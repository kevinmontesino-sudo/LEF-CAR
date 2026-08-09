interface BrandLabelProps {
  name: string;
  id: string;
}

export default function BrandLabel({ name, id }: BrandLabelProps) {
  return (
    <p
      id={id}
      className="px-6 min-[861px]:px-16 pt-10 min-[861px]:pt-[56px] pb-0 text-[12px] font-bold tracking-[0.3em] uppercase text-muted scroll-mt-[76px]"
    >
      {name}
    </p>
  );
}
