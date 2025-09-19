import react, {useEffect,useState} from "React"


const Crousel =({images}) =>{
  const [curr , setCurr] = useState(1);

  return (
    <div>
    </div>
  )
}



export const Img = ()=>{

  const images = [
    'https://via.placeholder.com/600x400?text=Image+1',
    'https://via.placeholder.com/600x400?text=Image+2',
    'https://via.placeholder.com/600x400?text=Image+3',
  ];

  return (
       <Crousel prop ={images}/>
  )
}