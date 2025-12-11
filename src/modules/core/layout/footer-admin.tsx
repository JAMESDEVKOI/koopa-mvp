import { Logo } from "../components/logo"
import Link from "next/link"

export const FooterAdmin = () => {
  return (
    <footer className="flex flex-col gap-8 items-center justify-center bg-[#f8f7fc] py-8 px-4">
      <Logo href="/" />

      <div className="flex gap-4 items-center text-sm">
        <Link href="/" className="text-[#bbc0e4] ">
          Terminos y Condiciones
        </Link>
        <span className="block text-gray-400">|</span>
        <Link href="/" className="text-[#bbc0e4]">
          Notas de Lanzamiento
        </Link>
        <span className="block text-gray-400">|</span>
        <Link href={"/"} className="text-[#bbc0e4]">
          Guía de Usuario
        </Link>
        <span className="block text-gray-400">|</span>
        <Link href="/" className="text-[#bbc0e4]">
          Soporte
        </Link>
        <span className="block text-gray-400">|</span>
        <Link href="/" className="text-[#bbc0e4]">
          Informes de Auditoría
        </Link>
      </div>
      <h4 className="text-[#bbc0e4] text-sm">Copyright ©️ KOOPA 2025 </h4>
    </footer>
  )
}
