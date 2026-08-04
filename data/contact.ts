import type { ContactCard } from "@/types/contact";

import {
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export const contactCards: ContactCard[] = [
  {
    id: 1,
    title: "Open Hours",
    description: [
      "Monday-Friday",
      "8:00 am to 5:00 pm",
    ],
    icon: Clock,
  },

  {
    id: 2,
    title: "Our Address",
    description: [
      "802 Preston Rd, Maine",
      "96812, USA",
    ],
    icon: MapPin,
  },

  {
    id: 3,
    title: "Email",
    description: [
      "info@seliziakitchen.com",
    ],
    icon: Mail,
  },

  {
    id: 4,
    title: "Phone",
    description: [
      "+1 (123) 456-7890",
    ],
    icon: Phone,
  },
];