import { useState } from "react";
import DropdownButton from "./DropdownButton";
import DropdownContent from "./DropdownContent";

export default function DropdownList({listTitle, content}) {
  let [open, setOpen] = useState(false);
  let toggleDropdown = () => {
    setOpen((open = !open));
  };
  return (
    <div className="relative">
      <DropdownButton toggle={toggleDropdown} open={open}>
        {listTitle}
      </DropdownButton>
      <DropdownContent open={open}>{content}</DropdownContent>
    </div>
  );
}
