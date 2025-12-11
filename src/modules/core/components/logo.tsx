"use client"
import Link from "next/link"

type Logo = { href: string }

export const Logo = ({ href }: Logo) => {
  return (
    <Link
      href={href}
      className="ml-4 transition-transform duration-300 hover:scale-125"
      title="Ir a la página principal"
      aria-label="Ir a la página principal"
    >
      <img
        src="https://koopa.pe/wp-content/uploads/2022/09/logo_koopa_verde_transparente.png"
        alt="logo"
        width={150}
      />
    </Link>
  )
}
