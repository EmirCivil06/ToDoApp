export default function Popup({
  children,
  open = false,
  onClickClose,
  defaultCloseText = "OK",
}) {
  return (
    <div
      className={`
        fixed inset-0 z-100 bg-[rgba(0,0,0,0.4)]
        flex items-center justify-center
        ${open ? "opacity-100 visible" : "opacity-0 invisible"}
      `}
    >
      <div className="p-[clamp(0.5rem,1vw,1.25rem)] bg-white rounded-2xl flex flex-col gap-2">
        {children}
        <button
          onClick={onClickClose}
          className="bg-black text-white font-bold px-4 py-2 rounded-lg hover:cursor-pointer"
        >
          {defaultCloseText}
        </button>
      </div>
    </div>
  );
}

