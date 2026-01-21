// Gerekli olan element importları
import { Link } from "react-router";
import { FaHome, FaCheck, FaRegStar, FaHourglassStart, FaUserCircle } from "react-icons/fa";
import DropdownList from "./dropdown_components/DropdownList";
import { useEffect, useState } from "react";
import DropdownItem from "./dropdown_components/DropdownItem";
import AddTaskBtn from "./AddTaskButton";
import { getTodos } from "../api/Api";
// Nav Bar
export default function NavBar() {
  // Renderlanacak elementler için veri çekilmesi
  const [data, setData] = useState({lists: []});
  const [loading, setLoading] = useState(true);
  const iconSize = "clamp(1.2rem,1.2vw,1.6rem)" 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getTodos();
        setData({lists: response.data});
      } catch (error) {
        console.error("HATA");
      } finally {
        setLoading(false);
      }
    } 
    fetchData();
  }, []);

  return (
    <>
    {/* Ana nav bar */}
    <div className="fixed top-0 left-0 h-screen w-[clamp(13rem,14vw,20rem)] m-0 flex flex-col bg-white shadow-lg text-[clamp(1rem,1vw,1.2rem)] p-4 gap-4">
      <Link to="/">
        <button className="btn-navbar">
          <FaHome size={iconSize}/>
          Başlangıç
        </button>
      </Link>
      <Link to="/completed">
        <button className="btn-navbar">
          <FaCheck size={iconSize}/>
          Tamamlanmış
        </button>
      </Link>
      <Link to="/important">
        <button className="btn-navbar">
          <FaRegStar size={iconSize}/>
          Önemli
        </button>
      </Link>
      <Link to="/planned">
        <button className="btn-navbar">
          <FaHourglassStart size={iconSize}/>
          Planlanmış
        </button>
      </Link>
      <hr></hr>
      <DropdownList
        listTitle={"Bütün Yapılacaklar"}
        content={
          <div>
            {data.lists.map((item) => (
              <DropdownItem className="m-2" key={item.id}>{!loading ? item.name : "Yükleniyor..."}</DropdownItem>
            ))}
          </div>
        }
      />
      <Link to="/user" className="mt-auto">
        <button className="btn-navbar">
          <FaUserCircle size={"clamp(1.75rem,1.9vw,2.75rem)"} />
          Kullanıcı Adı
        </button>
      </Link>
    </div>
    {/* Yardımcı bar, buraya görev ekle, görev değiştir vb. eylemler eklenecek */}
    <div className="fixed top-0 left-[clamp(13rem,14vw,20rem)] w-screen h-[clamp(2.75rem,3.5vw,4.25rem)] bg-white shadow-lg flex flex-row text-[clamp(1rem,1vw,1.2rem)] p-4 pl-6">
      <AddTaskBtn/>
    </div>
    </>
  );
}
