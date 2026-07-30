const form = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");
const addProjectBtn = document.getElementById("addProjectBtn");


console.log("Project JS Loaded");


// Show / Hide Form

if(addProjectBtn){

addProjectBtn.addEventListener("click",()=>{

    if(form.style.display==="block"){
        form.style.display="none";
    }
    else{
        form.style.display="block";
    }

});

}



// ADD PROJECT

form.addEventListener("submit", async(e)=>{

    e.preventDefault();


    const title = document.getElementById("title").value;

    const description = document.getElementById("description").value;

    const status = document.getElementById("status").value;



    try{


        const response = await fetch(
            "http://localhost:5000/projects/add",
            {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                title,
                description,
                status

            })

        });



        const data = await response.json();


        console.log(data);



        if(data.success){

            alert(data.message);

            form.reset();

            loadProjects();

        }


    }
    catch(error){

        console.log(error);

    }


});






// GET PROJECTS


async function loadProjects(){


try{


const response = await fetch(
    "http://localhost:5000/projects"
);


const projects = await response.json();



projectList.innerHTML="";



projects.forEach(project=>{


projectList.innerHTML += `


<div class="project-card">


<div class="card-top">

<h2>
${project.title}
</h2>


<span class="status">
${project.status}
</span>


</div>


<p>
${project.description}
</p>



<div class="card-footer">


<button class="delete"
onclick="deleteProject('${project._id}')">

Delete

</button>


</div>



</div>


`;


});



}

catch(error){

console.log("Load Error",error);

}


}




// DELETE PROJECT


async function deleteProject(id){


try{


await fetch(
`http://localhost:5000/projects/${id}`,
{

method:"DELETE"

});


loadProjects();



}

catch(error){

console.log(error);

}


}




loadProjects();