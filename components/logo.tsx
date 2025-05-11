import Image from "next/image"
import Link from "next/link"

export function Logo({ size = "default" }: { size?: "small" | "default" | "large" }) {
  // Size mappings
  const sizes = {
    small: { width: 24, height: 24, className: "h-6 w-auto" },
    default: { width: 32, height: 32, className: "h-8 w-auto" },
    large: { width: 48, height: 48, className: "h-12 w-auto" },
  }

  const { width, height, className } = sizes[size]

  // Always use the image now that we have it
  const useImage = true

  return (
    <Link href="/#home" className="flex items-center gap-2">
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
      <span className="text-xl font-bold">StaticFlow</span>
    </Link>
  )
}
