import Image from "next/image";

export function ImagePanel({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`premium-border relative overflow-hidden rounded-[2rem] ${className}`}>
      <Image src={src} alt={alt} width={1400} height={1000} className="h-full min-h-[360px] w-full object-cover opacity-75 saturate-75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(142,255,183,0.28),transparent_18rem),linear-gradient(180deg,rgba(2,6,4,0.05),rgba(2,6,4,0.8))]" />
    </div>
  );
}
