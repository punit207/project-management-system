const form = document.getElementById("timelineForm");
const timelineList = document.getElementById("timelineList");

// LOAD TIMELINE
async function loadTimeline() {

    try {

        const response = await fetch("http://localhost:5000/timeline");

        const data = await response.json();

        console.log("Timeline:", data);

        timelineList.innerHTML = "";

        if (!Array.isArray(data)) {
            console.log("Timeline data is not an array");
            return;
        }

        data.forEach(item => {

            timelineList.innerHTML += `

            <div class="timeline-card">

                <h2>${item.title}</h2>

                <p>${item.description}</p>

                <small>${new Date(item.date).toLocaleDateString()}</small>

                <h4>${item.status}</h4>

                <button onclick="deleteTimeline('${item._id}')">
                    Delete
                </button>

            </div>

            `;

        });

    } catch (error) {

        console.log("Timeline Load Error:", error);

    }

}


// ADD TIMELINE

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const date = document.getElementById("date").value;
    const status = document.getElementById("status").value;

    try {

        const response = await fetch("http://localhost:5000/timeline", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title,
                description,
                date,
                status
            })

        });

        const data = await response.json();

        console.log(data);

        alert(data.message);

        form.reset();

        loadTimeline();

    } catch (error) {

        console.log("Add Timeline Error:", error);

    }

});


// DELETE TIMELINE

async function deleteTimeline(id) {

    try {

        await fetch(`http://localhost:5000/timeline/${id}`, {

            method: "DELETE"

        });

        loadTimeline();

    } catch (error) {

        console.log("Delete Timeline Error:", error);

    }

}


loadTimeline();