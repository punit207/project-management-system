async function loadDashboard() {
    try {

        const response = await fetch("http://localhost:5000/dashboard");
        const data = await response.json();

        console.log(data);

        document.getElementById("totalProjects").innerText = 
        data.totalProjects || 0;

        document.getElementById("totalTasks").innerText = 
        data.totalTasks || 0;

        document.getElementById("completedTasks").innerText = 
        data.completedProjects || 0;

        document.getElementById("pendingTasks").innerText = 
        data.pendingProjects || 0;

        document.getElementById("inProgressTasks").innerText =
        data.inProgressProjects || 0;

        document.getElementById("totalMembers").innerText =
        data.totalMembers || 0;


    } catch (error) {
        console.log("Dashboard Error:", error);
    }
}

loadDashboard();