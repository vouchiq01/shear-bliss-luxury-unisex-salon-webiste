// The salon's own logo badge. Source file: public/logo.webp (original artwork: public/logo-source.png).
export function LogoMark({ size = 44 }) {
  return <img src="/logo.webp" width={size} height={size} alt="" aria-hidden="true" className="logo-mark" decoding="async" />
}

export default function Logo({ size = 48, href = '#top', onClick }) {
  return (
    <a href={href} className="brand" onClick={onClick} aria-label="Shear Bliss Luxury Unisex Salon — home">
      <LogoMark size={size} />
      <span>
        <b>Shear Bliss</b>
        <small>Luxury Unisex Salon</small>
      </span>
    </a>
  )
}
