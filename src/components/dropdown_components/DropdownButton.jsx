import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function DropdownButton({ children, open, toggle }) {
  return (
    <div
      className={`flex items-center w-fit p-4 bg-emerald-200 rounded-2xl cursor-pointer select-none ${
        open ? "border-b-blue-400 border-solid" : null
      }`}
      onClick={toggle}
    >
      {children}
      <span className="flex items-center justify-center mt-0.5 ml-4">
        {open ? <FaChevronUp /> : <FaChevronDown />}
      </span>
    </div>
  );
}
