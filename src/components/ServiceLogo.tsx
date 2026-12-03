export default function ServiceLogo({ id }: { id: string }) {
  const name = id === "training-provider" ? "academy" : id === "supply" ? "supplies" : id;
  const file = name === "academy" ? "Logo kagum academy.png" : `logo kagum ${name}.png`;
  return <div className="my-3 w-full max-w-[240px]"><img src={`/assets/logo/${file}`} alt={`Kagum ${name}`} className="h-auto w-full object-contain" /></div>;
}
