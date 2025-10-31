import { ReactElement } from "react";

export function SideBarItem({ text, icon }:{
    text:string;
    icon:ReactElement;
}){
    return <div className="flex justify-start text-gray-1000 cursor-pointer
    rounded hover:bg-gray-200 pl-4 transition-all duration-150">
       <div className="p-2 pt-3.5">{icon}</div>
       <div className="p-2 ">{text}</div>
    </div>
}