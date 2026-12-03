export default function ServiceLogo({ id }: { id: string }) {
  const name = id === "training-provider" ? "academy" : id === "supply" ? "supplies" : id;
  return <div className="my-5 flex w-full items-center gap-3">
    <div className="h-32 w-32 shrink-0 overflow-hidden rounded bg-white sm:h-40 sm:w-40"><img src={`/assets/logo/Logo 'K' kagum ${name}.png?v=2`} alt={`Kagum ${name} symbol`} className="h-full w-full scale-[1.3] object-cover" /></div>
    <img src={`/assets/logo/Logo wording kagum ${name}.png?v=2`} alt={`Kagum ${name}`} className="min-w-0 flex-1 object-contain" />
  </div>;
}
