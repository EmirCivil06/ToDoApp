export default function DropdownContent({ children, open }) {
  return (
    <div
      className={`bg-emerald-200 flex min-w-full flex-col items-start p-3 mt-2 rounded-lg max-h-[40vh] overflow-y-scroll [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:h-0 transform-[translateY(-1.5%)] transition duration-150 ease-in-out opacity-0 ${
        open ? "opacity-100 transform-[translateY(0)]" : null
      }`}
    >
      {children}
    </div>
  );
}
