import { properties } from "@/lib/properties";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Car, CheckCircle2, Phone, Mail } from "lucide-react";

interface PropertyPageProps {
    params: Promise<{ slug: string }>;
}

export default async function PropertyPage({ params }: PropertyPageProps) {
    const { slug } = await params;
    const property = properties.find((p) => p.slug === slug);

    if (!property) {
        notFound();
    }

    return (
        <div className="bg-background min-h-screen">
            {/* Breadcrumbs */}
            <div className="bg-secondary/20 py-4 border-b border-border">
                <div className="container mx-auto px-4 text-sm text-muted-foreground">
                    <span>Home</span> / <span>Properties</span> / <span className="text-foreground font-medium">{property.title}</span>
                </div>
            </div>

            {/* Hero Section */}
            <section className="py-12 md:py-20 container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Badge className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm px-4 py-1 rounded-full uppercase font-bold tracking-wider">
                                {property.status}
                            </Badge>
                            <span className="text-muted-foreground font-medium uppercase tracking-widest text-xs">{property.type}</span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
                            {property.title.split("!").length > 1 ? (
                                <>
                                    <span className="text-primary">{property.title.split("!")[0]}!</span>
                                    {property.title.split("!")[1]}
                                </>
                            ) : property.title}
                        </h1>
                        <p className="text-xl text-muted-foreground">{property.address}</p>

                        <div className="grid grid-cols-3 gap-6 py-8 border-y border-border">
                            <div className="flex flex-col items-center text-center gap-2">
                                <Bed className="w-8 h-8 text-primary" />
                                <span className="font-bold text-xl">{property.bedrooms}</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Bedrooms</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2">
                                <Bath className="w-8 h-8 text-primary" />
                                <span className="font-bold text-xl">{property.bathrooms}</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Bathrooms</span>
                            </div>
                            <div className="flex flex-col items-center text-center gap-2">
                                <Car className="w-8 h-8 text-primary" />
                                <span className="font-bold text-sm leading-tight max-w-[80px]">{property.garage.split(" ")[1] + " " + property.garage.split(" ")[2]}</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Parking</span>
                            </div>
                        </div>

                        <div className="space-y-6 pt-4">
                            <h3 className="text-2xl font-bold italic border-l-4 border-primary pl-4">Property Overview</h3>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                {property.description}
                            </p>

                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                                {property.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                                        <span className="text-sm font-medium">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-4 pt-8">
                                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 rounded-full text-lg h-14 shadow-lg shadow-primary/20 flex gap-2">
                                    <Phone className="w-5 h-5" /> Call Us Now!
                                </Button>
                                <Button variant="outline" className="border-border hover:bg-secondary px-8 py-6 rounded-full text-lg h-14 border-2 flex gap-2">
                                    <Mail className="w-5 h-5" /> +1 (216) 376-7232
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/5">
                            <Image
                                src={property.mainImage}
                                alt={property.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>

                        {/* Gallery Grid */}
                        <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                            {property.gallery.map((img, i) => (
                                <div key={i} className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group shadow-md">
                                    <Image
                                        src={img}
                                        alt={`${property.title} ${i + 1}`}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Sidebar / More Projects Preview Section Mockup */}
            <section className="py-20 bg-secondary/10 border-t border-border mt-12">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4">Other Recent <span className="text-primary italic">Transformations</span></h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* These would be other properties from the properties.ts data */}
                        <div className="bg-background rounded-2xl overflow-hidden shadow-xl border border-border/50 group cursor-pointer hover:translate-y-[-4px] transition-all">
                            <div className="h-48 relative">
                                <Image src="/images/1.webp" alt="Property" fill className="object-cover" />
                            </div>
                            <div className="p-6">
                                <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Triple the Value</h4>
                                <p className="text-muted-foreground text-sm">Strategic multi-family investment in Cleveland.</p>
                            </div>
                        </div>
                        <div className="bg-background rounded-2xl overflow-hidden shadow-xl border border-border/50 group cursor-pointer hover:translate-y-[-4px] transition-all">
                            <div className="h-48 relative">
                                <Image src="/images/Finished-Projects.webp" alt="Property" fill className="object-cover" />
                            </div>
                            <div className="p-6">
                                <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Live in One, Rent the Other</h4>
                                <p className="text-muted-foreground text-sm">Revenue generating duplex transformation.</p>
                            </div>
                        </div>
                        <div className="bg-background rounded-2xl overflow-hidden shadow-xl border border-border/50 group cursor-pointer hover:translate-y-[-4px] transition-all">
                            <div className="h-48 relative flex items-center justify-center bg-secondary/50">
                                <Image src="/images/GCH-Logo.png" alt="Logo" width={150} height={50} className="opacity-50 grayscale" />
                            </div>
                            <div className="p-6">
                                <h4 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">View All Properties</h4>
                                <p className="text-primary font-semibold text-sm">Discover more opportunities →</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
