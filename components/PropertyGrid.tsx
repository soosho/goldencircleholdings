import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { properties } from "@/lib/properties"

export default function PropertyGrid() {
    // Combine real properties with some mock data for the grid until more are added
    const displayProjects = [
        ...properties,
        {
            slug: "triple-the-value",
            title: "Triple the Value",
            status: "Under Contract!" as const,
            mainImage: "/images/1.webp",
            description: "Multi-family investment opportunity with high return potential."
        },
        {
            slug: "curb-appeal-comfort",
            title: "Curb Appeal + Comfort",
            status: "Completed" as const,
            mainImage: "/images/Untitled-design-1-1.webp",
            description: "Beautifully renovated single-family home in a quiet neighborhood."
        },
        {
            slug: "modern-revitalization",
            title: "Modern Revitalization",
            status: "In Progress" as const,
            mainImage: "/images/Finished-Projects.webp",
            description: "Complete overhaul of a classic property with modern finishes."
        }
    ].slice(0, 4);

    return (
        <section className="py-20 bg-background px-4 md:px-10">
            <div className="container mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h3 className="text-primary font-bold tracking-widest text-sm uppercase mb-3">Project Highlights</h3>
                        <h2 className="text-3xl md:text-5xl font-bold">Discover Our Latest <span className="text-primary italic">Investment Opportunities</span></h2>
                    </div>
                    <p className="text-muted-foreground max-w-sm">
                        Explore our curated list of properties that offer security and strategic growth for your portfolio.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {displayProjects.map((project, index) => (
                        <Link key={index} href={`/properties/${project.slug}`}>
                            <Card className="overflow-hidden border-none shadow-xl hover:translate-y-[-8px] transition-all duration-300 h-full group">
                                <AspectRatio ratio={4 / 3} className="relative overflow-hidden">
                                    <Image
                                        src={project.mainImage}
                                        alt={project.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground font-bold px-3 py-1 rounded-full uppercase text-[10px] tracking-tighter">
                                        {project.status}
                                    </Badge>
                                </AspectRatio>
                                <CardContent className="p-6">
                                    <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h4>
                                    <p className="text-muted-foreground text-sm line-clamp-2">
                                        {project.description}
                                    </p>
                                </CardContent>
                                <CardFooter className="px-6 pb-6 pt-0">
                                    <span className="text-primary font-bold text-sm hover:underline decoration-2 underline-offset-4 flex items-center gap-1">
                                        View Details
                                        <span className="group-hover:translate-x-1 transition-transform">→</span>
                                    </span>
                                </CardFooter>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}
