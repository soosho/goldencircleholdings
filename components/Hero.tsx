import { Button } from "@/components/ui/button"
import Image from "next/image"

export default function Hero() {
    return (
        <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/Front-page-picture.png"
                    alt="Golden Circle Holdings Portfolio"
                    fill
                    className="object-cover brightness-[0.4]"
                    priority
                />
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <h2 className="text-primary font-semibold tracking-wider text-xl mb-4">
                    WHERE STRATEGY MEETS SECURITY
                </h2>
                <h1 className="text-white text-4xl md:text-7xl font-bold mb-8 max-w-4xl mx-auto leading-tight">
                    Giving Future To Your <span className="text-primary italic">Investment</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
                    Revitalizing communities and rewarding investors through strategic and secure real estate opportunities.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-10 text-lg h-14">
                        Get Started
                    </Button>
                    <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black rounded-full px-10 text-lg h-14 bg-transparent backdrop-blur-sm">
                        View Properties
                    </Button>
                </div>
            </div>

            {/* Subtle Overlay Pattern */}
            <div className="absolute inset-0 z-[1] pointer-events-none opacity-20"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}>
            </div>
        </section>
    )
}
