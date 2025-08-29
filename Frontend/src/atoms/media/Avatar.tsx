export default function Avatar({ src }: { src?: string }) {
  return <img className="h-10 rounded-full" src={src ?? "images/person-icon.png"} />;
}
