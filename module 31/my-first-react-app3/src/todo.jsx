/*export default function ToDo({task,isDone}){
    
    return(

<li>Task:{task}</li>


    )
}*/


/*export default function ToDo({task,isDone,time=0}){
    
    if(isDone===false){
        return <li>Done:{task} duration:{time}</li>
    }
   // else{
      //  return <li>Do now:{task}</li>
      return <li>To be done:{task} duration:{time}</li>
}
*/


/*export default function ToDo({task,isDone,time=0}){
    return isDone?<li>Done:{task}</li>:<li>Not done:{task}</li>
}*/

/*export default function ToDo({task,isDone,time=0}){
    //return isDone && <li>Done task:{task} time:{time}</li>
return isDone || <li>Done task:{task} time:{time}</li>


}*/


/*export default function ToDo({task,isDone,time=0}){
    const displayTime=time?time:500;
    let listItem;
    if(isDone===true){
         listItem=<li>Done:{task} duration:{time}</li>
    }
    else{
     
      listItem=<li>pending:{task} duration:{time}</li>
     }
     return listItem
}*/