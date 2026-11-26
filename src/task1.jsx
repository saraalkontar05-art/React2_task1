import React, { useState, useEffect } from "react";
import img1 from "./assets/photo_2026-07-16_22-59-46.jpg";
import img2 from "./assets/photo_٢٠٢٦-١٠-٢٠_٠٣-٣١-٤١.jpg";
import img3 from "./assets/photo_2026-11-25_16-08-40.jpg";

function Task1() {
  const images = [
    {
      id: 1,
      img: img2,
    },
    {
      id: 2,
      img: img1,
    },
    {
      id: 3,
      img: img3,
    },
  ];
  const [indexImg, setIndexImg] = useState(0);
  const [darkMode, setDarkMode] = useState(true);
  const [taskInput, setTaskInput] = useState("");
  const [arrayTasks , setArrauTasks] = useState([]);
  const [completed, setCompleted] = useState(false);
  
  function nextImage(e) {
    setIndexImg((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }

  function changeColor(e) {
    document.querySelectorAll(".color-update").forEach((element) =>
        (element.style.color = e.target.value));
    document.querySelectorAll(".bg-color-update").forEach((element) =>
        (element.style.backgroundColor = e.target.value));
  }

  function DarkMode(e) {
    setDarkMode((prev) => !prev);
  }

  function addTask(e){
    if(taskInput.trim() !== ""){
        setArrauTasks([...arrayTasks, {id: Date.now(), title: taskInput, completed: false}])
        setTaskInput("")
    }
  }
  
  const completedTask  = arrayTasks.filter((task)=> task.completed === true);

  function Checked(id){
    setArrauTasks((prev) =>
        prev.map((task) => 
        task.id === id ? {...task, completed: !task.completed}: task))
  }

  const[second, setSecond] = useState(0);
  const[min, setMin] = useState(0);
  const[isStart, setIsStart] = useState(false);

  useEffect(()=>{
    if(!isStart) return;
        const interval = setInterval(() => {
        setSecond((prev) => prev +1)
    }, 1000)
    
   
    return ()=> clearInterval(interval);
  },[isStart])

  useEffect(()=>{
    if(!isStart) return;
        const interval = setInterval(() => {
        setMin((prev) => prev +1)
    }, 60000)
    
    
    return()=> clearInterval(interval);
  },[isStart])

  const[taskInput2, setTaskInput2] = useState("");
  const[arrayTasks2, setArrauTasks2] = useState([]);

  function addTask2(e){
    if(taskInput2.trim() !== ""){
        setArrauTasks2([...arrayTasks2, {id: Date.now(), title: taskInput2}])
        setTaskInput2("")
    }
  }

  const[loading, setLoading] = useState(false);
  function Loading(){
    setLoading(true);
    setTimeout(()=> {
      setLoading(false);
    }, 3000 )

  }

  const [count, setCount] = useState(0);

  return (
    <div className="container-fluit px-0 pt-5"
    style={{ 
    backgroundImage: `linear-gradient(rgba(0,0,0,${darkMode ? 1 : 0.4}),rgba(0,0,0,${darkMode ? 0.7 : 0.4})),url(${images[indexImg].img})`,
    }}
    >
      <div className="row ">
        <div className="col-12 text-center">
          <h1 className="color-update" style={{ color: "#650f2d" }}>
            SARA ALKONTAR
          </h1>
          <hr className="bg-color-update border-0 "
           style={{ height: "4px", backgroundColor: "#650f2d", opacity: "1" }}
          />
          <h2 className="color-update" style={{ color: "#650f2d" }}>
            Intelligent Productivity Dashboard
          </h2>
          <p className="text-white">
            Lorem ipsum dolor sit amet, consectetur adipisicing.
          </p>
          <div className="d-flex gap-2 ms-5 mt-5">
            <label className="text-white">
              Color
              <input type="color" onChange={changeColor} />
            </label>
            <button
              className="bg-color-update border-0 "
              style={{
                backgroundColor: "#650f2d",
                borderRadius: "15px",
                color: "white",
              }}
              onClick={DarkMode}
            >
              Change Mode
            </button>
            <button
              className="bg-color-update border-0 "
              style={{
                backgroundColor: "#650f2d",
                borderRadius: "15px",
                color: "white",
              }}
              onClick={nextImage}
            >
              Change bg-Image
            </button>
          </div>
          <div className="text-start p-4 mt-5" style={{backgroundColor:`${darkMode?"rgba(74, 3, 3, 0.5)": "rgba(125, 91, 91, 0.5)" }`, borderRadius:"15px", margin:"1rem 3rem"}}>
            <h5 className="color-update" style={{ color: "#650f2d" }}>
              TASK MANAGER
            </h5>
            <input
              type="text"
              placeholder="add new task"
              style={{
                boxShadow: "0 4px 8px white",
                border: "none",
                borderRadius: "10px",
                padding: "5px 8px",
              }}
              value={taskInput}
              onChange={(e)=>setTaskInput(e.target.value)}
              onKeyDown={(e) =>{if(e.key==="Enter"){addTask(e)}}}
            />
            <ul className="list-unstyled text-white mt-3">
            {
                arrayTasks.map((task)=>(
                    <li key={task.id} className="d-flex justify-content-between mb-3">
                        <label>
                            <input type="radio" className="me-3" onClick={() => Checked(task.id)} checked={task.completed}/>
                            {task.title}
                        </label>
                        <button className="ms-2 p-1 border-0" style={{backgroundColor: "#650f2d",borderRadius: "15px",color: "white"}}
                        onClick={()=>{
                            setArrauTasks(arrayTasks.filter((item)=> item.id !== task.id ))
                        }}
                        >delete</button>
                    </li>                    
                ))
            }
            </ul>
            <div className="progress">
                <div className="progress-bar bg-color-update "
                style={{width:`${(completedTask.length / arrayTasks.length ) * 100 }%` , backgroundColor:"#650f2d" }}
                ></div>
            </div>
            <p className="color-update text-center" style={{color:"white"}}>{parseInt((completedTask.length / arrayTasks.length ) * 100) }%</p>
          </div>

          <div className="text-start p-4 mt-5" style={{backgroundColor:`${darkMode?"rgba(74, 3, 3, 0.5)": "rgba(125, 91, 91, 0.5)" }`, borderRadius:"15px", margin:"1rem 3rem"}}>
            <h5 className="color-update" style={{ color: "#650f2d" }}>
              FOCUS SESSION
            </h5>
            <p className="text-center color-update" style={{color:"#650f2d"}}>{min} : {second}</p>
            <button className="bg-color-update" style={{border:"none",borderRadius:"10px", padding:"0 6px",color:"white", margin:"10px", backgroundColor:"#650f2d"}}
            onClick={() => setIsStart(true)}
            >Start</button>
            <button onClick={() => {setSecond(0); setMin(0) ; setIsStart(false)}} style={{border:"none",borderRadius:"10px", padding:"0 6px",color:"white", backgroundColor:"rgb(125,91,91)"}}>Reset</button>
          </div>

          <div className="text-start p-4 mt-5" style={{backgroundColor:`${darkMode?"rgba(74, 3, 3, 0.5)": "rgba(125, 91, 91, 0.5)" }`, borderRadius:"15px", margin:"1rem 3rem"}}>
            <h5 className="color-update" style={{ color: "#650f2d" }}>
              AL TASKS GENERATION
            </h5>
             <input
              type="text"
              placeholder="Type new task"
              style={{
                boxShadow: "0 4px 8px white",
                border: "none",
                borderRadius: "10px",
                padding: "5px 8px",
              }}
              value={taskInput2}
              onChange={(e)=>setTaskInput2(e.target.value)}
            />
            <button  className="ms-3 p-1 border-0 bg-color-update" style={{backgroundColor: "#650f2d",borderRadius: "15px",color: "white"}}
            onClick={addTask2}
            >Generat</button>
            <ul className=" text-white mt-3">
            {
                arrayTasks2.map((task)=>(
                    <li key={task.id}>
                      {task.title} Lorem ipsum dolor sit amet co 
                    </li>                    
                ))
            }
            </ul>

          </div>

          <div className="text-start p-4 mt-5" style={{backgroundColor:`${darkMode?"rgba(74, 3, 3, 0.5)": "rgba(125, 91, 91, 0.5)" }`, borderRadius:"15px", margin:"1rem 3rem"}}>
            <h5 className="color-update" style={{ color: "#650f2d" }}>
              MOTIVATION
            </h5>
            <p className="text-center text-white loading">{loading? "loading..." : "FALID"} </p>
            <button  className="ms-3 px-2 py-1 border-0 bg-color-update" style={{backgroundColor: "#650f2d",borderRadius: "15px",color: "white"}}
             onClick={Loading}
            >{loading? "loading..." : "NEW QUICK"}</button>
          </div>

          <div className="text-start p-4 mt-5" style={{backgroundColor:`${darkMode?"rgba(74, 3, 3, 0.5)": "rgba(125, 91, 91, 0.5)" }`, borderRadius:"15px", margin:"1rem 3rem"}}>
            <h5 className="color-update" style={{ color: "#650f2d" }}>
              ANALYTICS
            </h5>
            <p className="text-white">
              TASK COMPLETED : {completedTask.length} / {arrayTasks.length} </p>
            <p className="text-white">COUNT : {count}</p>
            <button className="px-3 py-1 border-0 bg-color-update" style={{backgroundColor: "#650f2d",borderRadius: "15px",color: "white"}}
            onClick={()=>setCount((prev) => prev+1)}>start</button>
          </div>


        </div>
      </div>
    </div>
  );
}

export default Task1;
