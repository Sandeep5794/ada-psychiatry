import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

const NavItem = ({item}) => {
    if (!item.children?.length) {
    return (
      <Link
        href={item.href}
        className="text-sm font-medium text-white hover:text-white"
      >
        {item.label}
      </Link>
    );
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-white outline-none hover:text-white">
        {item.label}
        <ChevronDown className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-48">
        {item.children.map((child) => (
          <DropdownMenuItem key={child.href} asChild className="cursor-pointer py-2">
            <Link href={child.href}>{child.label}</Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default NavItem