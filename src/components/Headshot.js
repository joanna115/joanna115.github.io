import Image from "next/image";
import { profile } from "@/content/profile";

// Shows Joanna's photo when profile.headshot is set, otherwise a styled placeholder.
export default function Headshot({ className = "", sizes = "(min-width: 768px) 320px, 60vw", priority = false }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-blush via-lilac to-sky ${className}`}>
      {profile.headshot ? (
        <Image
          src={profile.headshot}
          alt={`Headshot of ${profile.firstName} ${profile.lastName}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-[50%_35%]"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center" role="img" aria-label="Headshot placeholder">
          <div className="absolute -left-6 -top-8 h-32 w-32 rounded-full bg-butter/80 blur-2xl" />
          <div className="absolute -bottom-10 -right-4 h-36 w-36 rounded-full bg-bubble/60 blur-2xl" />
          <span className="relative font-serif text-[clamp(3rem,7vw,5.5rem)] italic leading-none text-ink">
            jg
          </span>
        </div>
      )}
    </div>
  );
}
