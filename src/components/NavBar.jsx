// Gerekli olan element importları
import { Link } from "react-router";
import {
  FaHome,
  FaCheck,
  FaRegStar,
  FaHourglassStart,
  FaUserCircle,
} from "react-icons/fa";
import Popup from "./Popup";
import { useState } from "react";
import AddElementBtn from "./AddTaskButton";

// Nav Bar
export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [listFormOpen, setListFormOpen] = useState(false);

  const iconSize = "clamp(1.2rem,1.2vw,1.6rem)";
  return (
    <>
      {/* Ana nav bar */}
      <div className="fixed top-0 left-0 h-screen w-[clamp(13rem,14vw,20rem)] m-0 flex flex-col bg-white shadow-lg text-[clamp(1rem,1vw,1.2rem)] p-4 gap-4">
        <Link to="/">
          <button className="btn-navbar">
            <FaHome size={iconSize} />
            Günüm
          </button>
        </Link>
        <Link to="/completed">
          <button className="btn-navbar">
            <FaCheck size={iconSize} />
            Tamamlanmış
          </button>
        </Link>
        <Link to="/important">
          <button className="btn-navbar">
            <FaRegStar size={iconSize} />
            Önemli
          </button>
        </Link>
        <Link to="/planned">
          <button className="btn-navbar">
            <FaHourglassStart size={iconSize} />
            Planlanmış
          </button>
        </Link>
        <hr></hr>
        <Link to="/all-todos">
          <button className="flex pt-2 pb-2 p-3 items-center bg-emerald-300 justify-self-center hover:bg-emerald-500 transition-[0.7s] select-none cursor-pointer rounded-lg">
            Bütün Yapılacaklar
          </button>
        </Link>
        <Link to="/user" className="mt-auto">
          <button className="btn-navbar">
            <FaUserCircle size={"clamp(1.75rem,1.9vw,2.75rem)"} />
            Kullanıcı Adı
          </button>
        </Link>
      </div>
      {/* Yardımcı bar, buraya görev ekle, görev değiştir vb. eylemler eklenecek */}
      <div className="fixed top-0 left-[clamp(13rem,14vw,20rem)] w-screen h-[clamp(2.75rem,3.5vw,4.25rem)] bg-white shadow-lg flex flex-row text-[clamp(1rem,1vw,1.2rem)] p-4 pl-6">
        <AddElementBtn onClick={() => setOpen(true)} />
      </div>
      <Popup
        open={open}
        children={
          <div>
            <AddElementBtn
              defaultText="Yapılacak Ekle..."
              onClick={() => {
                setTaskFormOpen(true);
                setOpen(false);
              }}
            />
            <AddElementBtn
              defaultText="Yapılacaklar Listesi Ekle..."
              onClick={() => {
                setListFormOpen(true);
                setOpen(false);
              }}
            />
          </div>
        }
        defaultCloseText="Geri Dön"
        onClickClose={() => setOpen(false)}
      />
      <Popup
        open={taskFormOpen}
        defaultCloseText="Vazgeç"
        onClickClose={() => {
          setTaskFormOpen(false);
          setOpen(true);
        }}
        children={"Buraya görev ekleme elementleri gelecek"}
      />
      <Popup
        open={listFormOpen}
        defaultCloseText="Vazgeç"
        onClickClose={() => {
          setListFormOpen(false);
          setOpen(true);
        }}
        children={"Buraya da liste ekleme elementleri gelecek"}
      />
    </>
  );
}
