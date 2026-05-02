import { useState } from "react"

function Random()
{
    const[num,setNum]=useState(0)
    const [color,setColor]=useState("white")
      const [count, setCount] = useState(5)

    function generateNumber(){
        const random = Math.floor(Math.random()*10+1)
        setNum(random)
        setColor("cyan")
        if(count===0) return
         setCount(count - 1)
    }
    

    return(
        <div style={{backgroundColor:"crimson",height:"250px",marginLeft:"450px",color:"white",padding:"20px" ,width:"500px",textAlign:"center",marginTop:"100px"}}>
            <h1>Random Number Generator</h1>
            <h2 style={{color:"gold"}}>{num}</h2>
            <h3>Clicks Left: {count}</h3>
            <button style={{ backgroundColor:color,borderRadius:"5px",padding:"10px",border:"none"}} onClick={generateNumber}  disabled={count === 0}>Generate Number</button>

            {num!== 0 && (num % 2===0? <p style={{color:"lime",fontSize:"20px"}}>Even Number</p>:<p style={{color:"yellow",fontSize:"20px"}}>Odd Number</p>)}

        </div>
    )

}

export default Random