const resources = {
  color: "/images/brewhub-logo.png",
  white: "/images/brewhub-logo-white.png",
};

export function Logo({
  version,
  className,
}: {
  version: "color" | "white";
  className?: string;
}) {
  return <img src={resources[version]} className={className} />;
}
