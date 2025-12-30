import Link from "next/link";
import { House } from "lucide-react";
import ActiveLink from "../active-link/ActiveLink";

const navItems = [
    {href: '/about', text: 'About'},
    {href: '/contact', text: 'Contact'},
    {href: '/pricing', text: 'Pricing'},
]

const Navbar = async() => {
  return (
    <nav className="flex bg-blue-400 opacity-60 p-2 px-10 ">

        <Link href="/" className="flex items-center gap-2 text-white">
              <House strokeWidth={2} size={18} />
              <span className="text-white">Home</span>
        </Link>

        <div className="flex flex-1 justify-end"></div>

        {navItems.map((navItem) => (
            <ActiveLink key={navItem.href} href={navItem.href} text={navItem.text} />
        ))}

    </nav>
  )
}

export default Navbar
