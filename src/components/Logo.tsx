export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className={`font-sans font-bold tracking-[0.3em] text-xl md:text-2xl ${light ? 'text-white' : 'text-navy'}`}>
      LUXBURY
    </div>
  );
}
