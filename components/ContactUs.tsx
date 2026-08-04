import Image from "next/image";
import { Badge } from "./ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardContent } from "./ui/card";
import { contactCards } from "@/data/contact";

const ContactUs = () => {
  return (
    <section id="contact" className="bg-muted mb-12 md:mb-16 lg:mb-20 py-4">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-1 justify-center items-center text-center mb-12">
          <div className="mb-24 max-w-3xl">
            <Badge
              variant="outline"
              className="text-foreground font-normal rounded-xl mb-5 text-sm px-2 py-0.5"
            >
              Contact Us
            </Badge>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-3">
              Get in touch with us
            </h2>
            <p className="text-xl text-muted-foreground mb-3">
              We eagerly look forward to warmly welcoming you very soon to our
              event. It promises to be a memorable experience filled with
              exciting activities.
            </p>
          </div>
          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-12 max-w-7xl ">
            <Image
              src="/images/contact-us-01.webp"
              alt="Contact Us"
              width={700}
              height={700}
              className="size-full object-cover"
            />
            <div className="flex flex-col items-start">
              <h3 className="text-2xl mb-2">We&apos;re here to serve you</h3>
              <p className="text-start text-lg text-muted-foreground mb-10">
                We would love to hear from you, Whether you have a question,
                need a reservation, or want to learn more about our offerings,
                we &apos; re here to assist.
              </p>
              <div className="grid w-full grid-cols-2 max-sm:grid-cols-1 gap-6 auto-rows-fr">
                {contactCards.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Card
                      key={item.id}
                      className="flex h-full flex-col items-center gap-6 border bg-background transition-all duration-300 hover:border-primary rounded-none"
                    >
                      <Avatar className="flex items-center justify-center p-2">
                        <Icon size={24} />
                      </Avatar>

                      <CardContent className="flex flex-1 flex-col items-center text-center">
                        <h4 className="mb-3 text-lg font-semibold">
                          {item.title}
                        </h4>

                        <div className="text-base space-y-1 text-muted-foreground font-medium">
                          {item.description.map((line, index) => (
                            <p key={index}>{line}</p>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
