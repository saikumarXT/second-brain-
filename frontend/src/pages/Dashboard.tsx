import { SideBar } from "../components/Sidebar.js"
import { Button } from "../components/Buttons.js"
import { PlusIcon } from "../icons/plusIcon.js"
import { ShareIcon} from "../icons/shareIcon.js"
import { Card } from "../components/Card.js";
import { CreateComponent } from "../components/CreateContentmodal.js"
import { useState } from "react"

export function DashBoard() {
const [modelOpen,onModelOpen]=useState(false)

  return<><div>
    <SideBar/>
    <div className="p-4 ml-72 min-h-screen bg-gray-100 border-l-2">
      <CreateComponent open={modelOpen} OnClose={()=>{
        onModelOpen(false);
      }}/>
      <div className="flex justify-end gap-4">
   <Button  text="Add Content" onClick={()=> { onModelOpen(true)}} variant="secondary"  startIcon={<ShareIcon/>}/>
   <Button  text="Share Brain" variant="primary" startIcon={<PlusIcon/>} />
  </div>

  <div className="flex gap-4 ml-6">
   <Card type="youtube" link="https://www.youtube.com/watch?v=BIIFHF-UFFo"  title="news"/>
   <Card type="twitter" link="https://x.com/Shruti_0810/status/1983738179707338791"  title="my tweet"/>
  </div>
  </div>
  </div>
  </>
}

