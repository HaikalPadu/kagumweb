export default function ServiceLogo({ id, compact = false }: { id: string; compact?: boolean }) {
  const name = id === "training-provider" ? "academy" : id === "supply" ? "supplies" : id;
  const file = name === "academy" ? "Logo kagum academy.png" : name === "digital" ? "logo kagum digital.png?v=20261204" : `logo kagum ${name}.png`;
  return <div className={compact ? "w-[240px] max-w-full" : "my-3 w-full max-w-[240px]"}><img src={`/assets/logo/${file}`} alt={`Kagum ${name}`} className={compact ? "h-24 w-full object-cover" : "h-auto w-full object-contain"} /></div>;
}
