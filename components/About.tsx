import { Badge } from "@/components/ui/badge"
import { Button } from "./ui/button"
import { ArrowRight, Sparkles, ChefHat, Users, Trophy } from "lucide-react"
import Image from "next/image"

const About = () => {
  return (
    <section id="about" className="bg-muted mb-12 md:mb-16 lg:mb-20 py-6">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col gap-1 justify-center items-center text-center mb-12">
                <div className="mb-24 max-w-3xl">
                    <Badge variant="outline" className="text-foreground font-normal rounded-xl mb-5 text-sm px-2 py-0.5">
                        About Us
                    </Badge>
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3">
                        Our story & achievements
                    </h2>
                    <p className="text-xl text-muted-foreground mb-3">
                        At Restaurant, every dish tells a story. With years of dedication and a passion for fine dining, we &apos; ve transformed the art of cooking into an unforgettable experience
                    </p>
                    <Button className="text-base cursor-pointer group rounded-full p-4 h-10">
                      Order Now <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Button>
                </div>
                <div className="relative w-full">
                    <Image src="/images/about-us.webp" alt="About Us" width={700} height={700} className="w-full h-full object-cover"/>
                    <div className="lg:absolute grid gap-10 border sm:max-lg:grid-cols-2 lg:-translate-x-1/2 lg:w-3/4 -bottom-25 bg-background left-1/2 p-8 px-10 grid-cols-4 max-sm:grid-cols-1">
                        <div className="flex flex-col items-center justify-center text-center gap-2.5">
                            <Sparkles size={28}/>
                            <span className="font-semibold text-2xl">20+</span>
                            <p className="text-lg text-muted-foreground">
                                Years of Culinary
                                <br/>
                                Expertise
                            </p>
                        </div>
                        <div className="flex flex-col items-center justify-center text-center gap-2.5">
                            <ChefHat size={28}/>
                            <span className="font-semibold text-2xl">70+</span>
                            <p className="text-lg text-muted-foreground">
                                Signature Dishes
                                <br/>
                                Perfected
                            </p>
                        </div>
                        <div className="flex flex-col items-center justify-center text-center gap-2.5">
                            <Users size={28}/>
                            <span className="font-semibold text-2xl">500+</span>
                            <p className="text-lg text-muted-foreground">
                                Happy Guests
                                <br/>
                                Every Month
                            </p>
                        </div>
                        <div className="flex flex-col items-center justify-center text-center gap-2.5">
                            <Trophy size={28}/>
                            <span className="font-semibold text-2xl">25</span>
                            <p className="text-lg text-muted-foreground">
                                Prestigious
                                <br/>
                                Culinary Awards
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About