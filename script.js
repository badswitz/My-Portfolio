// A. Dark Mode Toggle
document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark-mode");
};

// B. Edit Job Title
document.getElementById("editJobBtn").onclick = function () {
    let newJob = prompt("Enter new job title:");
    if (newJob) {
        document.getElementById("jobTitle").textContent = newJob;
    }
};

// C. Show / Hide Skills
document.getElementById("toggleSkillsBtn").onclick = function () {
    let skills = document.getElementById("skillsSection");
    if (skills.style.display === "none") {
        skills.style.display = "block";
        this.textContent = "Hide Skills";
    } else {
        skills.style.display = "none";
        this.textContent = "Show Skills";
    }
};

// D. Live Character Counter
document.getElementById("msgBox").onkeyup = function () {
    let remaining = 200 - this.value.length;
    document.getElementById("counter").textContent = remaining;
};

// E. Form Validation
function validateForm() {
    let name = document.getElementById("nameField").value;
    let email = document.getElementById("emailField").value;

    if (name === "" || email === "") {
        alert("Name and Email are required!");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

// F. Display Today’s Date
document.getElementById("dateDisplay").textContent =
    "Today is: " + new Date().toDateString();

// G. EXTRA FEATURE — Image Switcher
document.getElementById("imgBtn").onclick = function () {
    let img = document.getElementById("profileImg");
    img.src = img.src.includes("profile1")
        ? "../../../Submitted%20files/Villanueva,%20Sebastian%20F/M.%20Laboratory%20Activity%202/profile2.jpg"
        : "../../../Submitted%20files/Villanueva,%20Sebastian%20F/M.%20Laboratory%20Activity%202/profile1.jpg";
};
