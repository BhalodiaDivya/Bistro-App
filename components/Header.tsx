"use client";
import { useEffect } from "react";
import type { NavLink } from "@/types/header";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme-toggle";
import { Menu } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link";

type NavbarProps = {
  navlinks: NavLink[];
};

const Header = ({ navlinks }: NavbarProps) => {
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="border-b z-2 bg-background sticky top-0 h-16 flex items-center mb-10">
      <div className="max-w-7xl w-full mx-auto flex justify-between items-center gap-6 px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
          >
            <rect
              width="32"
              height="32"
              rx="16"
              transform="matrix(1 0 0 -1 0 32)"
              fill="var(--primary)"
            ></rect>
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.6335 9.37402C12.4778 9.37402 14.145 10.1271 15.3467 11.3418L11.8436 14.8456C10.6136 14.0151 8.62354 14.2897 7.48627 17.2828C7.42492 17.4438 7.36357 17.6049 7.30222 17.7659C7.03765 18.4622 7.17875 19.1777 7.67952 19.6785C8.18029 20.1785 8.89578 20.3196 9.59133 20.055L10.0752 19.8717C13.0683 18.7345 13.3429 16.7444 12.5123 15.5144L15.964 12.0627C17.1427 10.884 17.9019 10.0979 19.5499 9.62786C20.1289 9.46298 20.7401 9.37402 21.372 9.37402C25.0338 9.37402 28.0016 12.3426 28.0016 16.0044C28.0016 19.6662 25.0338 22.634 21.372 22.634C19.5545 22.634 17.908 21.9024 16.7102 20.7183L19.961 17.4683C20.237 17.6302 20.5515 17.7007 20.8919 17.6754C21.3804 17.6386 21.7869 17.4139 22.0768 17.019L24.9456 13.1217L24.7892 12.9653L21.8375 15.9162C21.7884 15.966 21.7071 15.966 21.658 15.9162C21.609 15.8671 21.609 15.7858 21.658 15.7368L24.6097 12.7851L24.382 12.5581L21.4311 15.5098C21.3812 15.5588 21.3007 15.5588 21.2508 15.5098C21.2018 15.4599 21.2018 15.3794 21.2508 15.3295L24.2025 12.3779L23.9748 12.1509L21.0238 15.1026C20.974 15.1516 20.8935 15.1516 20.8436 15.1026C20.7945 15.0527 20.7945 14.9722 20.8436 14.9223L23.7953 11.9714L23.6473 11.8234C23.5906 11.8556 23.5346 11.8917 23.4809 11.9308L19.7416 14.6831C19.3467 14.9737 19.122 15.3794 19.0852 15.8679C19.0591 16.2084 19.1297 16.5228 19.2922 16.7996L16.086 20.0059C15.0614 20.953 14.3168 21.6915 13.0177 22.1923C12.2784 22.4776 11.474 22.634 10.6335 22.634C6.97246 22.634 4.00391 19.6662 4.00391 16.0044C4.00391 12.3426 6.97246 9.37402 10.6335 9.37402Z"
              fill="var(--primary-foreground)"
            ></path>
          </svg>
          <p className="text-xl font-semibold text-primary">Bistro</p>
        </div>
        <div className="lg:flex items-center hidden ">
          {navlinks.map((navlink) => (
            <a
              key={navlink.id}
              href={navlink.path}
              className={`rounded-full px-3 py-1.5 transition-all duration-200 text-base 
                          ${
                            activeSection === navlink.path
                              ? "bg-muted text-primary"
                              : "text-muted-foreground hover:bg-muted hover:text-primary"
                          }
                          dark:hover:bg-primary/5
                        `}
            >
              {navlink.name}
            </a>
          ))}
        </div>
        <div className="flex items-center">
          <ThemeToggle />
          <Button
            className={`text-sm md:text-base cursor-pointer bg-primary rounded-full px-3 h-9 ml-4 font-medium`}
          >
            Book table
          </Button>
           <DropdownMenu>
            <DropdownMenuTrigger render={
              <Button variant="ghost" size="icon" className="h-9 w-9 ml-3 cursor-pointer border border-muted rounded-2xl transition-all duration-300 hover:scale-105 hover:bg-accent flex justify-center items-center lg:hidden">
                <Menu/>
              </Button>} />
            <DropdownMenuContent align="end" className="p-2 min-w-48 rounded-2xl shadow-none">
              <DropdownMenuGroup>
                {
                  navlinks.map((navlink) => (
                    <DropdownMenuItem
                      key={navlink.id}
                      onClick={() => {
                          document
                          .querySelector("#about")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="text-sm hover:bg-primary/10 hover:text-primary! focus:text-primary focus:bg-primary/10 rounded-2xl cursor-pointer px-3 py-2 font-medium"
                    >
                      <Link className="text-foreground hover:text-primary" href={navlink.path}>
                        {navlink.name}
                      </Link>
                    </DropdownMenuItem>
                  ))
                }
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
