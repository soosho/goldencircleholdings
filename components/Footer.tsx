import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-secondary text-secondary-foreground pt-20 pb-10 px-4 md:px-10 border-t border-white/5">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Bio */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-block">
                            <Image
                                src="/images/GCH-Logo.png"
                                alt="Golden Circle Holdings"
                                width={200}
                                height={60}
                                className="brightness-110"
                            />
                        </Link>
                        <p className="text-muted-foreground leading-relaxed">
                            Golden Circle Holdings LLC is dedicated to revitalizing communities and providing investors with secure, strategic real estate opportunities. Our expertise ensures growth and reliability.
                        </p>
                        <div className="flex items-center gap-4">
                            <Link href="#" className="p-2 bg-background/5 hover:bg-primary transition-colors rounded-full text-white">
                                <Facebook className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-background/5 hover:bg-primary transition-colors rounded-full text-white">
                                <Instagram className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-background/5 hover:bg-primary transition-colors rounded-full text-white">
                                <Twitter className="w-5 h-5" />
                            </Link>
                            <Link href="#" className="p-2 bg-background/5 hover:bg-primary transition-colors rounded-full text-white">
                                <Linkedin className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:pl-10">
                        <h3 className="text-xl font-bold mb-8 relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <ul className="space-y-4">
                            <li><Link href="/" className="hover:text-primary transition-colors flex items-center gap-2 group">
                                <span className="text-primary group-hover:translate-x-1 transition-transform">›</span> Home
                            </Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors flex items-center gap-2 group">
                                <span className="text-primary group-hover:translate-x-1 transition-transform">›</span> About Us
                            </Link></li>
                            <li><Link href="/properties" className="hover:text-primary transition-colors flex items-center gap-2 group">
                                <span className="text-primary group-hover:translate-x-1 transition-transform">›</span> Properties
                            </Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors flex items-center gap-2 group">
                                <span className="text-primary group-hover:translate-x-1 transition-transform">›</span> Contact Us
                            </Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors flex items-center gap-2 group">
                                <span className="text-primary group-hover:translate-x-1 transition-transform">›</span> Privacy Policy
                            </Link></li>
                        </ul>
                    </div>

                    {/* Office Hours */}
                    <div>
                        <h3 className="text-xl font-bold mb-8 relative inline-block">
                            Office Hours
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <ul className="space-y-4 text-muted-foreground">
                            <li className="flex justify-between border-b border-white/5 pb-2">
                                <span>Monday - Friday:</span>
                                <span className="text-white font-medium">7AM - 5PM EST</span>
                            </li>
                            <li className="flex justify-between border-b border-white/5 pb-2">
                                <span>Saturday:</span>
                                <span className="text-white font-medium">9AM - 2PM EST</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday:</span>
                                <span className="text-primary font-bold">Closed</span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:pl-10">
                        <h3 className="text-xl font-bold mb-8 relative inline-block">
                            Contact Us
                            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full"></span>
                        </h3>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <div className="p-3 bg-primary/20 rounded-xl">
                                    <MapPin className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <div className="font-bold text-white">Location</div>
                                    <div className="text-sm text-muted-foreground">Cleveland, Ohio, USA</div>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="p-3 bg-primary/20 rounded-xl">
                                    <Phone className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <div className="font-bold text-white">Call Us</div>
                                    <div className="text-sm text-muted-foreground">+1 (216) 376-7232</div>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="p-3 bg-primary/20 rounded-xl">
                                    <Mail className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <div className="font-bold text-white">Email Us</div>
                                    <div className="text-sm text-muted-foreground break-all">mwebb@goldencircleholdings.net</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-muted-foreground">
                        © {new Date().getFullYear()} <span className="text-white font-bold">Golden Circle Holdings LLC</span>. All rights reserved.
                    </p>

                </div>
            </div>
        </footer>
    )
}
