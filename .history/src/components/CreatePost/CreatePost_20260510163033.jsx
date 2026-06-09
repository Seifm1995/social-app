import React from "react";
import style from "./CreatePost.module.css";

export default function CreatePost() {
  return (
    <>
      <div className="w-full md:w-[60%] lg:w-[80%] mx-auto bg-slate-200 p-4 rounded-lg my-12 ">
        <form>
          <div>
            <label htmlFor="body">Text</label>
            <input type="text" className=""/>
          </div>
          <div></div>
          <div></div>
        </form>
      </div>
    </>
  );
}
