import { Card, CardContent} from "@/components/ui/card"
import Image from "next/image"
import { Separator } from "@/components/ui/separator";
import type { FoodCard as FoodCardType } from "@/types/food-card";

type FoodCardProps = {
  food: FoodCardType;
};


const FoodCard = ({food}: FoodCardProps) => {
  return (
    <Card className="overflow-hidden border border-primary/10 hover:border-primary duration-300 rounded-none">
      <Image src={food.image} alt={food.title} width={500} height={350} className="w-full rounded-none"/>
      <CardContent className="space-y-2 px-6 py-5">
        <h3 className=" text-start text-lg font-semibold">{food.title}</h3>
        <Separator />
        <div className="items-start">
          <p className="text-base text-start font-medium text-muted-foreground mb-1"> {food.type} </p>
          <p className="text-base text-start text-muted-foreground">{food.description} </p>
        </div>
      </CardContent>
    </Card>
  )
}

export default FoodCard