import React,{useState,useEffect} from "react"

 const Tab = ({cont})=>{
  const [active, setActive] = useState(0);

  return(
    <div>
      <div className="tabs-open">
      {cont.map((value, index) => (
  <button
    className={index === active ? "active" : ""}
    key={index}
    onClick={() => setActive(index)}
  >
    {value.label}
  </button>
))}
      </div>
      <div>
        {cont[active].content}
      </div>
    </div>
  )
} 

export const Main =()=>{
  const tabs = [
    { label: 'Tab 1', content: <div>Content of Tab 1</div> },
    { label: 'Tab 2', content: <div>Content of Tab 2</div> },
    { label: 'Tab 3', content: <div>Content of Tab 3</div> },
  ];
   return <Tab cont={tabs}/>
}