import { useState } from "react";
import Popup from "../Popup";

export default function Planned() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <div className="page-default">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam libero
        aut autem laboriosam iure exercitationem error distinctio molestiae
        cumque fugit, deleniti quam blanditiis in at incidunt assumenda
        inventore excepturi nisi.
        <button onClick={() => setOpen(true)}> Popup</button>
      </div>
      <Popup open={open} onClickClose={() => setOpen(false)}>Bu bir popup<br></br> BU BİR POPUP</Popup>
    </>
  );
}
