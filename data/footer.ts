import type { FooterLink, FooterIcons } from "../types/footer";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandTwitter,
  IconBrandYoutube,
} from "@tabler/icons-react";

export const footerlinks: FooterLink[] = [
    {
        id: 1,
        name:"About Us",
        path: "#about",
    },
    {
        id: 2,
        name: "Testimonials",
        path: "#testimonials",
    },
    {
        id: 3,
        name: "Contact Us",
        path: "#contact",
    },
    {
        id: 4,
        name: "Offers",
        path: "#offers"
    }
]

export const footericons: FooterIcons[] = [
    {
        id: 1,
        name:"Facebook",
        path: "#Facebook",
        icon: IconBrandFacebook,
    },
    {
        id: 2,
        name: "Instagram",
        path: "#instagram",
        icon : IconBrandInstagram,
    },
    {
        id: 3,
        name: "Twitter",
        path: "#twitter",
        icon: IconBrandTwitter,
    },
    {
        id: 4,
        name: "youtube",
        path: "#youtube",
        icon : IconBrandYoutube,
    }
]
