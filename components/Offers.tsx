import { Badge } from './ui/badge'
import Image from 'next/image'
import { Button } from './ui/button'
import { kaushan } from "@/app/layout";

const Offers = () => {
  return (
        <section id="offers" className="mb-12 md:mb-16 lg:mb-20">
            <div className="flex flex-col max-w-7xl px-6 mx-auto gap-1 justify-center items-center text-center">
               <div className="mb-24">
                   <Badge variant="outline" className="text-foreground font-normal rounded-xl mb-5 text-sm px-2 py-0.5">
                       Offers
                   </Badge>
                   <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3">
                       Explore our Offerings
                   </h2>
                   <p className="text-xl text-muted-foreground mb-3">
                       Don &apos; t miss out on the dining experience. Reserve your table and indulge in a culinary journey today.
                   </p>
               </div>
               <div className="grid md:grid-cols-4 w-full gap-6 grid-cols-1">
                   <div className="relative row-span-2 col-span-2 overflow-hidden">
                       <Image src="/images/offers-image-01.webp" alt="offers" width={500} height={500} className="size-full object-cover hover:scale-105 duration-300"/>
                       <div className="z-1 absolute top-5 right-3 text-white">
                           <p className={`${kaushan.className} text-lg md:text-xl lg:text-2xl xl:text-3xl`}>Lunch Deal - $9.99</p>
                       </div>
                       <div className="z-1 absolute top-20 right-3 ">
                           <Button className={`text-base cursor-pointer bg-primary rounded-full px-3 h-9 ml-4 font-medium`}>Book your table</Button>
                       </div>
                   </div>
                   <div className="relative col-span-2 overflow-hidden">
                       <Image src="/images/offers-image-02.webp" alt="offers" width={500} height={500} className="size-full object-cover hover:scale-105 duration-300"/>
                       <div className="z-1 absolute bottom-15 left-4 text-white">
                           <p className={`${kaushan.className} text-lg md:text-xl lg:text-2xl xl:text-3xl`}>BOGO Special</p>
                       </div>
                       <div className="z-1 absolute bottom-5 left-4 ">
                           <Button className={`text-base cursor-pointer bg-primary rounded-full px-3 h-9 ml-4 font-medium`}>Claim Offer</Button>
                       </div>
                   </div>
                   <div className="relative col-span-2 max-h-60 overflow-hidden">
                       <Image src="/images/offers-image-03.webp" alt="offers" width={500} height={500} className="size-full object-cover hover:scale-105 duration-300"/>
                       <div className="z-1 absolute top-6 right-12 text-white">
                           <p className={`${kaushan.className} text-lg md:text-xl lg:text-2xl xl:text-3xl`}>Family Meal – $29.99</p>
                       </div>
                       <div className="z-1 absolute top-20 right-12 ">
                           <Button className={`text-base cursor-pointer bg-primary rounded-full px-3 h-9 ml-4 font-medium`}>Book your table</Button>
                       </div>
                   </div>
               </div>
            </div>
    </section>
  )
}

export default Offers