import React, { useState } from "react";
import style from "./CreatCommentModal.module.css";


const CreatCommentModal = () => {

const [isShow, setIsShow] = useState(false)

function toggleShow() {
  setIsShow(true)
}

 return ( <>

<button onClick={toggleShow} data-modal-target="authentication-modal" data-modal-toggle="authentication-modal" className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none" type="button">
  Toggle modal
</button>
{isShow &&}
 
</>

);
};

export default CreatCommentModal;
