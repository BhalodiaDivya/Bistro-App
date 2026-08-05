import Image from "next/image";
import { Star } from "lucide-react";

import { Badge } from "./ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

import { testimonials } from "@/data/testimonial";

const Testimonials = () => {
  return (
    <section id="testimonials">
      <div className="max-w-7xl mx-auto px-6 flex max-sm:flex-col sm:gap-12 lg:gap-24 mb-12 md:mb-16 lg:mb-20">
        <div className="lg:w-1/3 sm:w-1/2 max-sm:w-full flex flex-col justify-center items-start">
          <Badge
            variant="outline"
            className="mb-5 rounded-xl px-2 py-0.5 text-sm font-normal"
          >
            Testimonials
          </Badge>

          <h2 className="mb-3 text-2xl sm:text-3xl lg:text-4xl font-semibold">Customers Feedback</h2>

          <p className="mb-3 text-xl text-muted-foreground">
            Here &apos; s how our customers enjoyed our restaurant and the
            services we offer.
          </p>
        </div>
        <Carousel className="lg:w-2/3 sm:w-1/2 max-sm:w-full"
                  opts={{
                  align: "start",
                  slidesToScroll: 1,
                  }}
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="basis-full lg:basis-1/2"
              >
                <div className="h-full">
                  <Card className=" h-full rounded-none border bg-muted duration-300 hover:border-primary">
                    <CardContent className="flex flex-col py-6">
                      <div className="mb-6 flex items-center gap-4">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          width={56}
                          height={56}
                          className="rounded-full object-cover"
                        />
                        <h3 className="text-base font-medium">
                          {testimonial.name}
                        </h3>
                      </div>
                      <div className="mb-6 flex gap-1">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <Star
                            key={index}
                            size={22}
                            className={
                              index < testimonial.rating
                                ? "fill-yellow-500 text-yellow-500"
                                : "fill-accent text-accent"
                            }
                          />
                        ))}
                      </div>
                      <p className="text-base">
                        {testimonial.review}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="max-lg:hidden cursor-pointer rounded-full hover:bg-primary hover:text-muted"/>
          <CarouselNext className="max-lg:hidden cursor-pointer rounded-full hover:bg-primary hover:text-muted"/>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
