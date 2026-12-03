export default function ServiceLogo({ id }: { id: string }) {
  const name = id === "training-provider" ? "academy" : id === "supply" ? "supplies" : id;
  return <div className="my-5 flex w-full items-center gap-3">
    <div className="h-20 w-20 shrink-0 overflow-hidden rounded bg-white sm:h-24 sm:w-24"><img src={`/assets/logo/Logo 'K' kagum ${name}.png?v=2`} alt={`Kagum ${name} symbol`} className="h-full w-full object-cover" /></div>
    <img src={`/assets/logo/Logo wording kagum ${name}.png?v=2`} alt={`Kagum ${name}`} className="min-w-0 max-w-60 flex-1 object-contain" />
  </div>;
}
