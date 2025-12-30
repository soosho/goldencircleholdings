import { BadgeCheck, Users, TrendingUp, Key } from "lucide-react"

const stats = [
    {
        label: "Verified Properties",
        value: "150+",
        description: "Secure and vetted real estate assets.",
        icon: <BadgeCheck className="w-8 h-8 text-primary" />
    },
    {
        label: "Satisfied Customers",
        value: "1,200+",
        description: "Investors who trust our strategic approach.",
        icon: <Users className="w-8 h-8 text-primary" />
    },
    {
        label: "Successful Projects",
        value: "98%",
        description: "Consistent delivery of high-value results.",
        icon: <TrendingUp className="w-8 h-8 text-primary" />
    },
    {
        label: "Expert Management",
        value: "15+ Yrs",
        description: "Decades of experience in real estate.",
        icon: <Key className="w-8 h-8 text-primary" />
    }
]

export default function Stats() {
    return (
        <section className="py-20 bg-secondary text-secondary-foreground relative overflow-hidden">
            {/* Abstract background shape */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Numbers Speak For <span className="text-primary italic">Themselves</span></h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Our track record of success is built on a foundation of trust, expertise, and a commitment to delivering excellence.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center text-center group">
                            <div className="mb-6 p-4 rounded-2xl bg-background/5 border border-primary/20 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                                {stat.icon}
                            </div>
                            <div className="text-4xl md:text-5xl font-bold mb-2 text-white">{stat.value}</div>
                            <div className="text-primary font-bold text-lg mb-3 uppercase tracking-wider">{stat.label}</div>
                            <p className="text-muted-foreground text-sm max-w-[200px]">
                                {stat.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
