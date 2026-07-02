import { Button } from "@/components/ui/button";
import Logo from "./Logo";
import Navbar from "./Navbar";
import GradientButton from "@/components/common/ui-items/GradientButton";
import MobileNav from "./MobileNav";

const Header = () => {
  return (
    <header className="py-4 md:px-10 px-5 bg-black">
      <div className="header__inner flex justify-between items-center">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">
          <Navbar />
          <GradientButton title="Book an Appointment" showIcon={false} />
        </div>
        <MobileNav />
      </div>
    </header>
  );
};

export default Header;
