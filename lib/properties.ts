export interface Property {
    slug: string;
    title: string;
    address: string;
    status: "Sold" | "Available" | "Under Contract" | "In Progress";
    type: string;
    bedrooms: number;
    bathrooms: number;
    garage: string;
    description: string;
    features: string[];
    mainImage: string;
    gallery: string[];
    price?: string;
}

export const properties: Property[] = [
    {
        slug: "stylish-duplex-makeover",
        title: "Sold! Stylish Duplex Makeover",
        address: "4126 E 143rd St, Cleveland, OH 44128",
        status: "Sold",
        type: "Colonial Duplex",
        bedrooms: 4,
        bathrooms: 2,
        garage: "Detached 2-car garage",
        description: "This property stands as a testament to our commitment to detail, design, and quality. From the ground up, every element of this classic colonial duplex has been reimagined and revitalized, blending its original charm with the requirements of modern living.",
        features: [
            "Brand-new flooring throughout",
            "Rebuilt modern fireplace in the main living area",
            "Fully remodeled kitchen with sleek stainless steel appliances",
            "Recessed lighting and fresh interior paint",
            "New plumbing and newly installed hot water heater",
            "Updated electrical systems",
            "Improved energy efficiency with some new windows"
        ],
        mainImage: "/images/properties/stylish-duplex-makeover/Untitled-design-1.png",
        gallery: [
            "/images/properties/stylish-duplex-makeover/1.png",
            "/images/properties/stylish-duplex-makeover/17.png",
            "/images/properties/stylish-duplex-makeover/8.png",
            "/images/properties/stylish-duplex-makeover/15.png",
            "/images/properties/stylish-duplex-makeover/3.png",
            "/images/properties/stylish-duplex-makeover/14.png",
            "/images/properties/stylish-duplex-makeover/12.png",
            "/images/properties/stylish-duplex-makeover/10.png",
            "/images/properties/stylish-duplex-makeover/16.png",
            "/images/properties/stylish-duplex-makeover/11.png",
            "/images/properties/stylish-duplex-makeover/9.png"
        ]
    }
];
