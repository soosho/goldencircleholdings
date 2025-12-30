import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Phone, Mail, Facebook, Instagram } from "lucide-react"

export default function Navbar() {
  return (
    <header className="w-full flex flex-col items-center">
      {/* Top Bar */}
      <div className="w-full bg-secondary text-secondary-foreground py-2 px-4 md:px-10 flex flex-col md:flex-row justify-between items-center text-sm gap-2">
        <div className="flex items-center gap-6">
          <a href="tel:+12163767232" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Phone className="w-4 h-4 text-primary" />
            +1 (216) 376-7232
          </a>
          <a href="mailto:mwebb@goldencircleholdings.net" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="w-4 h-4 text-primary" />
            mwebb@goldencircleholdings.net
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground mr-2">Follow Us:</span>
          <Link href="#" className="hover:text-primary transition-colors">
            <Facebook className="w-4 h-4" />
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            <Instagram className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b border-border py-4 px-4 md:px-10 flex justify-between items-center">
        <Link href="/" className="flex items-center">
          <Image 
            src="/images/GCH-Logo.png" 
            alt="Golden Circle Holdings" 
            width={180} 
            height={60} 
            className="h-10 w-auto"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors decoration-2 underline-offset-4 hover:underline">Home</Link>
          <Link href="/about" className="hover:text-primary transition-colors decoration-2 underline-offset-4 hover:underline">About Us</Link>
          <Link href="/properties" className="hover:text-primary transition-colors decoration-2 underline-offset-4 hover:underline">Properties</Link>
          <Link href="/contact" className="hover:text-primary transition-colors decoration-2 underline-offset-4 hover:underline">Contact Us</Link>
        </div>

        <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
          Call Us!
        </Button>
      </nav>
    </header>
  )
}
