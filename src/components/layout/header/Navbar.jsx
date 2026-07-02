import { NAV_ITEMS } from "@/data/navigation";
import NavItem from "./NavItem";

const Navbar = () => {
  return (
    <nav className="items-center gap-8 md:flex">
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.label} item={item} />
      ))}
    </nav>
  );
};

export default Navbar;
