"use client";

import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem} from "@/components/ui/carousel";
import { useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const Hero = () => {
  const images = [
    "/images/dish-01.webp",
    "/images/dish-02.webp",
    "/images/dish-05.webp",
  ];

  const autoplay = useMemo(
    () =>
      Autoplay({
        delay: 3000,
        stopOnInteraction: true,
      }),
    [],
  );

  return (
    <section className="mb-12 md:mb-16 lg:mb-20 py-25">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-5 gap-16 max-lg:grid-cols-1 items-center justify-center">
        <div className="flex flex-col max-lg:items-center justify-center gap-5 lg:col-span-3">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl max-lg:text-center font-semibold">
            Savor the taste of perfection
          </h1>
          <p className=" text-muted-foreground text-xl max-w-xl max-lg:text-center">
            Welcome to Restaurant where passion meets the plate.From sizzling
            appetisers to signature desserts, every dish is crafted to delight
            your senses.
          </p>
          <div className="flex items-center gap-3">
            <Button className="text-base cursor-pointer group flex rounded-full p-4 h-10">
              Order Now <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button className="text-base cursor-pointer rounded-full bg-primary/10 text-primary hover:bg-primary/20 p-4 h-10">
              Book Table
            </Button> 
          </div>
        </div>
        <div className="flex justify-center lg:col-span-2">
          <Carousel className="w-full max-w-100" plugins={[autoplay]}>
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <Image
                    src={image}
                    alt={`Food ${index + 1}`}
                    width={400}
                    height={400}
                    className=" w-full rounded-3xl object-cover"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Hero;
