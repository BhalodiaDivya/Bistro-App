import { Badge } from "@/components/ui/badge"
import MenuCard from "@/components/MenuCard";
import { menuCards } from "@/data/menu-items";

const MenuItems = () => {
  return (
    <section className="mb-12 md:mb-16 lg:mb-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-1 justify-center items-center text-center mb-12">
            <div className="mb-24 max-w-2xl">
                <Badge variant="outline" className="text-foreground font-normal rounded-xl mb-5 text-sm px-2 py-0.5">
                    New Items
                </Badge>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3">
                    Fresh menu items
                </h2>
                <p className="text-xl text-muted-foreground">
                    Explore our most recent additions to the menu. Each dish is designed to delight your taste buds and provide a memorable dining experience.
                </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {
                    menuCards.map((menu) => (
                        <MenuCard key={menu.id} menu={menu}/>
                    ))
                }
            </div>
        </div>
    </section>
  )
}

export default MenuItems;