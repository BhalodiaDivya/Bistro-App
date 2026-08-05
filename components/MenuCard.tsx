import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import type { MenuCard } from "@/types/menu-card";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

type MenuCardProps = {
  menu: MenuCard;
};


const MenuCard = ({menu}: MenuCardProps) => {
  return (
    <Card className="overflow-hidden border border-primary/10 hover:border-primary duration-300 max-lg:last:col-span-full rounded-none">
      <Image src={menu.image} alt={menu.title} width={500} height={350} className="w-full rounded-none"/>
      <CardContent className="space-y-2 px-6 py-5">
        <h3 className=" text-start text-xl font-semibold">{menu.title}</h3>
        <p className="text-base text-start text-muted-foreground">{menu.description} </p>
        <Button className="text-base cursor-pointer flex group rounded-full bg-primary/10 text-primary hover:bg-primary/20 p-4 h-10">
          Full menu <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1"/>
        </Button>
      </CardContent>
    </Card>
  )
}

export default MenuCard