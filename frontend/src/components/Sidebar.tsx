import { SideBarItem } from "./sideBarItem.js";
import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon.js";
import { BrainIcon } from "../icons/BrainIcon.js";


export function SideBar(){
    return<div className="p-4 h-screen bg-white border-r w-72 fixed">
      <div className="flex pl-2.5 pb-4 font-medium items-center">
            <div className="p-2 text-purple-700">
            {<BrainIcon/>}</div>
            Brainly
            </div>
            <div className="pt-4 pl-4">
       <SideBarItem text="Twitter" icon={<TwitterIcon/>} />
       <SideBarItem text="Youtube" icon={<YoutubeIcon/>} />
       </div>
    </div>
}