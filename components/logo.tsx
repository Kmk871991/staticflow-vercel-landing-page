import Image from "next/image"
import Link from "next/link"

export function Logo({ size = "default" }: { size?: "small" | "default" | "large" }) {
  // Size mappings - INCREASED SIZES
  const sizes = {
    small: { width: 32, height: 32, className: "h-8 w-auto" },
    default: { width: 40, height: 40, className: "h-10 w-auto" },
    large: { width: 56, height: 56, className: "h-14 w-auto" },
  }

  const { width, height, className } = sizes[size]

  // Always use the image now that we have it
  const useImage = true

  return (
    <Link href="/#home" className="flex items-center gap-3">
      {useImage ? (
        <Image src="/logo.png" width={width} height={height} className={className} alt="StaticFlow Logo" priority />
      ) : (
        // Fallback text-based logo (keeping as backup)
        <div
          className="flex items-center justify-center rounded-full bg-primary text-white font-bold"
          style={{ width: `${width}px`, height: `${height}px` }}
        >
          SF
        </div>
      )}
      <span className="flex items-baseline">
        <span className="text-xl font-bold" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
          STATIC
        </span>
        <span className="text-xl font-bold italic" style={{ fontFamily: "'Times New Roman', Times, serif" }}>
          FLOW
        </span>
      </span>
    </Link>
  )
}
