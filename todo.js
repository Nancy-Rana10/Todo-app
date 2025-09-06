var t = document.getElementById("t");
var taskbox=document.getElementById("taskbox");
var list = document.getElementById("list"); 
var task;
var cross
var cbh;
var btn;
localStorage.setItem('name','nancy');
localStorage.setItem('name','ravi');


// jb window load hoegi mtlb screen refresh hoegi ,tb sare tasks dubara show krne k liye
window.onload=function ()
{
    let tasks = JSON.parse(localStorage.getItem('tasks'));
    tasks.forEach(taskText =>{
       //agr task checked hoga ,to vo show nhi hoga
        if (taskText.state === false)
        addTask(taskText.task);
    }
    )
}

t.addEventListener("keypress",function (event) {
    if(event.key === "Enter"){
        //trim function se dono side se extra spaces remove hojege ,so that agr user
        //glti se spaces dal b de to vo invalid consider na ho 
        if (t.value.trim() === "") {
            alert("Please enter a task");
        } else {
            //only useful content hi aage use kre ,extra spaces avoid ho ,isliye yha b use krlia 
            addTask(t.value.trim());
            t.value = "";
        }
    }})

    function addTask(taskText){
    // checkbox
    cbh=document.createElement("input");
    cbh.setAttribute("type","checkbox");
    cbh.style.marginLeft="30px";
    //task
    let l = document.createElement('li');
    l.innerText = taskText;
    //dlt bin
    let del = document.createElement('div');
    del.setAttribute("id", "dlt");
    del.innerHTML="🪣";
    del.style.display="inline";
    //edit pencil
    let edit = document.createElement('div');
    edit.setAttribute("id", "et");
    edit.innerHTML="✏️";
    edit.style.display="inline";
    l.appendChild(cbh);
    l.appendChild(del);
    l.appendChild(edit);
    list.appendChild(l);   

        
    //checkbox k liye event
    cbh.addEventListener("click",function (e){
        
                    l.style.textDecoration = "line-through"; 
                    
                    updateLocalStorage();
                    


        });
        
        //removing element wala event
        del.addEventListener("click", function(e) {
            if (confirm("Are you sure you want to remove this task?")) {
                list.removeChild(e.target.parentNode);
                updateLocalStorage();
            }
        });
    
        //edit krne wala event
        edit.addEventListener("click", function(e) {
            let newTask = prompt("Edit your task");
            if (newTask) {
                e.target.parentNode.firstChild.textContent = newTask;
                updateLocalStorage();
            }
            
          
        });
        //agr kuch dlt ya edit nhi hua to simply task update ho jaenge localstorage me
        updateLocalStorage();    
    }
       
    function updateLocalStorage() {
        let tasks = [];
        let task_id=1;
        list.querySelectorAll('li').forEach(li => {
            let text=li.firstChild.textContent;
            // .checked boolean value return krta h checkbox ki ,agr checked to true nhi to false
            let status = li.querySelector("input[type='checkbox']").checked; 
            tasks.push({ id: task_id, task: text ,state:status});
            task_id++;
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
    
   
    

      
 