const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");


console.log("Task JS Loaded");



// Show Hide Form

if(addTaskBtn){

addTaskBtn.addEventListener("click",()=>{


if(taskForm.style.display==="block"){

taskForm.style.display="none";

}
else{

taskForm.style.display="block";

}


});


}





// ADD TASK


taskForm.addEventListener("submit",async(e)=>{


e.preventDefault();



const title = document.getElementById("title").value;

const description = document.getElementById("description").value;

const status = document.getElementById("status").value;

const project = document.getElementById("project").value;



try{


const response = await fetch(

"http://localhost:5000/tasks/add",

{

method:"POST",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify({

title,
description,
status,
project

})


}

);



const data = await response.json();
console.log("Tasks Response:", tasks);

if(!Array.isArray(tasks)){
    console.log("Tasks is not array");
    return;
}

console.log(data);



if(data.success){


alert(data.message);


taskForm.reset();


loadTasks();


}



}


catch(error){

console.log(error);

}



});







// GET TASKS


async function loadTasks(){


try{


const response = await fetch(

"http://localhost:5000/tasks"

);



const tasks = await response.json();



taskList.innerHTML="";



tasks.forEach(task=>{


taskList.innerHTML += `


<div class="project-card">


<div class="card-top">


<h2>
${task.title}
</h2>



<span class="status">
${task.status}
</span>


</div>



<p>
${task.description}
</p>



<p>
Project : ${task.project}
</p>



<button 
class="delete"
onclick="deleteTask('${task._id}')">

Delete

</button>



</div>


`;



});



}

catch(error){

console.log("Load Error",error);

}


}







// DELETE TASK


async function deleteTask(id){


await fetch(

`http://localhost:5000/tasks/${id}`,

{

method:"DELETE"

}

);


loadTasks();


}




loadTasks();