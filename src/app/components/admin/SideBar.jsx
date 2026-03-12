"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import { MdOutlineDashboardCustomize, MdCategory, MdPersonAdd } from "react-icons/md";
import { RiProductHuntLine } from "react-icons/ri";
import { IoIosColorPalette } from "react-icons/io";

import { User } from "lucide-react";



export default function SideBar() {
  const pathname = usePathname();

  const NavItem = [
    {
      name: "Dashboard",
      icon: <MdOutlineDashboardCustomize />,
      link: "/admin",
    },
    {
      name: "Category",
      icon: <MdCategory />,
      link: "/admin/category",
    },
    {
      name: "Products",
      icon: <RiProductHuntLine />,
      link: "/admin/product",
    },
    {
      name: "Colors",
      icon: <IoIosColorPalette />,
      link: "/admin/color",
    },
    {
     name: "User",
     icon: <User />,
     link: "/admin/login"
   },
   {
     name: "Register",
     icon: <MdPersonAdd />,
     link: "/admin/register"
    }
  ];

  return (
    <div className="bg-white h-[125vh] w-64 shadow-xl flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 text-[#ff7b00]">
        <h2 className="text-2xl font-bold">
          Admin <span className="text-black">Panel</span>
        </h2>
      </div>

      {/* Nav */}
      <nav className="p-4 space-y-2 flex-1">
        {NavItem.map((item, index) => {
          const active = pathname === item.link;

          return (
                 <Link
                   key={index}
                   href={item.link}
                   className={`flex items-center justify-between px-4 py-2 rounded-xl font-medium transition 
                  ${
                  active
                   ? "bg-[#ff7b00] text-white"
                   : "hover:text-white text-gray-700 hover:bg-[#ff7b00]"
                  }`}
                 >
                 <div className="flex items-center gap-4">
                 <span className="text-xl">{item.icon}</span>
                 <span>{item.name}</span>
                 </div>

                {/* Active Dot */}
                {active && (
               <span className="w-2 h-2 bg-white rounded-full"></span>
             )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
