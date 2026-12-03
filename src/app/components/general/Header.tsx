// Utils

// Next

// Components

import { NavItem } from "@/app/components/general/NavItem";

const Header = () => {
  return (
    <div className="flex justify-between bg-background gap-10 list-none font-bold sticky uppercase top-0 z-50">
      <NavItem />
    </div>
  );
};

export default Header;
