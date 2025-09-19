import React,{useState,useEffect} from "react"
import ReactDOM from 'react-dom';

const Model =({isOpen, onClose, children})=>{
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
     <div className ="pop-up" onClick={onClose}>
       <div className="pop-up2" onClick={e => e.stopPropagation()}>
         <button onClick={onClose}>Close</button>
         {children}
       </div>
        </div>,
        document.body
  )
}

export const Main2 =()=>{
  const [isOpen, setIsopen] = useState(false);

  return(
    <div>
    <button onClick={()=> setIsopen(true)}>open model</button>
    <Model isOpen={isOpen} onClose={()=>{setIsopen(false)}}>
      <h1>hello</h1>
      <p>muh me lelo</p>
      </Model>
    </div>
  )
}
