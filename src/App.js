import React,{useState,useEffect} from "react"
import {Main} from "./tab.jsx"
import {Main2} from "./Tab2.jsx"

export const App = ()=>{
  const list = ["a","b","c","d","e"];
      const[todo,setTodo] = useState([]);
      const[text, setText] = useState('');
      const [data ,setData] = useState([]);
      const [sea, setSec] = useState("");
      const [ans, setAns] = useState([]);
      const [open, setOpen] = useState(false)


      const search = (sea) => {
        const result = todo.filter(item => item.toLowerCase() === sea.toLowerCase());
        if(result.length >0){
        setAns(result);
        } else {setAns("not found")
      }
      setSec("")
      };
      
      useEffect( () =>{
        fetch('https://jsonplaceholder.typicode.com/todos/1').then(res => res.json()).then(data=>{
           setData(data);
        })}
      ,[])

      const add = () =>{
        if(text){
         setTodo([...todo,text])
         setText('');
        }
      }

      const remove = (index)=>{
         setTodo(todo.filter((_,i)=>(i !== index)))
      }

      return (
        <div>
          <Main />
          <Main2 />
          <ul>
            {todo.map((value,index) =>{
              return(
           <>
             <li key ={index}>{value}
             <button onClick={()=>remove(index)}>X</button>
             </li>
             </>
              )
            })}
          </ul>
          <input type="text" value={text} onChange={(e) => setText(e.target.value)}></input>
          <button onClick={add}>add text</button>
          <p>{data.title}</p>
          <input type="text" value={sea} onChange={(e) => setSec(e.target.value)} placeholder="search somethig"></input>
          <button onClick={() => (search(sea))}>search</button>
          <p>{ans}</p>
          <button onClick={() => setOpen(!open)}>menu</button>
          {open ? (
  todo.map((value, index) => (
    <li key={index}>
      {value}
    </li>
  ))
) : null}
        </div>
      )
}
export default App;