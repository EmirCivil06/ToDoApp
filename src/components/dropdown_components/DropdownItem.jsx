export default function DropdownItem({ children, onClick }) {
  return (
    <div
      className="p-2 w-full cursor-pointer rounded-lg m-[0.2rem] [&:hover]:bg-emerald-400 select-none transition duration-150 ease-in-out wrap-break-word whitespace-normal"
      onClick={onClick}
    >
      {children}
    </div>
  );
}
