const form = document.getElementById("teamForm");
const teamList = document.getElementById("teamList");


// GET MEMBERS

async function loadMembers() {

    try {

        const response = await fetch("http://localhost:5000/team");

        const members = await response.json();

        console.log("Members:", members);

        teamList.innerHTML = "";

        members.forEach(member => {

            teamList.innerHTML += `
            <div class="member-card">

                <div class="avatar">
                ${member.name.charAt(0).toUpperCase()}
                </div>

                <h2>${member.name}</h2>

                <p>${member.email}</p>

                <h4>${member.role}</h4>

                <button onclick="deleteMember('${member._id}')">
                Delete
                </button>

            </div>
            `;

        });

    }
    catch(error){

        console.log("Load Members Error:",error);

    }

}



// ADD MEMBER

form.addEventListener("submit", async (e) => {

    e.preventDefault();


    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const role = document.getElementById("role").value;


    const response = await fetch("http://localhost:5000/team", {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            email,
            role
        })

    });


    const data = await response.json();

    console.log(data);

    alert(data.message);

    form.reset();

    loadMembers();

});




// DELETE MEMBER

async function deleteMember(id){

    await fetch(`http://localhost:5000/team/${id}`,{

        method:"DELETE"

    });


    loadMembers();

}



loadMembers();