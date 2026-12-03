export default function ServiceLogo({ id }: { id: string }) {
  const brand = id === "training-provider" ? "academy" : id;
  const icon = brand === "academy" ? "/assets/kagum-academy-logo.png" : brand === "supply" ? "/assets/kagum-supplies-logo.png" : `/assets/logo/Logo 'K' kagum ${brand}.png`;
  const name = brand === "supply" ? "supplies" : brand;
  return <div className="my-5 flex items-center gap-4"><img src={icon} alt="" className="h-24 w-24 shrink-0 object-contain" /><img src={`/assets/logo/Logo wording kagum ${name}.png`} alt={`Kagum ${name}`} className="h-20 min-w-0 w-48 object-contain" /></div>;
}
