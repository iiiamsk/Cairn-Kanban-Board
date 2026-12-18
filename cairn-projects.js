// -------------------------------------------------------SIDEBAR TRACKER-------------------------------------------------------

// LOAD THE TASKS FROM THE "TASKS" ARRAY INTO LOCALSTORAGE UPON PAGE REFRESH
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let task_chart;

function update_tasks_count() {
    let todo_count = 0;
    let doing_count = 0;
    let done_count = 0;

    tasks.forEach(function(task_obj) {
        if (task_obj.boardColumn === "To-Do") {
            todo_count++;
        }
        if (task_obj.boardColumn === "Doing") {
            doing_count++;
        }
        if (task_obj.boardColumn === "Done") {
            done_count++;
        }
    });

    let tasks_count = todo_count + doing_count + done_count;

    // let total_tasks_count = localStorage.setItem("total_tasks_count", tasks_count);
    localStorage.setItem("todo_count", todo_count);
    localStorage.setItem("doing_count", doing_count);
    localStorage.setItem("done_count", done_count);
    localStorage.setItem("tasks_count", tasks_count);

    // _____________________________________________________________________________________________
    // UPDATE THE SIDEBAR TRACKER COUNT VALUES  
    let sidebar_tracker_done = document.querySelector("#sidebar-tracker-done");
    let sidebar_tracker_total = document.querySelector("#sidebar-tracker-total");
    let sidebar_tracker_img = document.querySelector("#sidebar-tracker-img");
    
    sidebar_tracker_done.textContent = done_count;
    sidebar_tracker_total.textContent = tasks_count;

    let completion_percentage = tasks_count > 0 ? (done_count / tasks_count) * 100: 0;

    if (completion_percentage <= 33.33) {
        sidebar_tracker_img.src = "https://github.com/iiiamsk/Cairn-Kanban-Board/blob/ASSETS/Cairn%20Symbol%20Status%20Phase-1.webp?raw=true";
    }

    else if (completion_percentage <= 99) {
         sidebar_tracker_img.src = "https://raw.githubusercontent.com/iiiamsk/Cairn-Kanban-Board/refs/heads/ASSETS/Cairn%20Symbol%20Status%20Phase-2.webp?raw=true";
    }

    else {
        sidebar_tracker_img.src = "https://github.com/iiiamsk/Cairn-Kanban-Board/blob/ASSETS/Cairn%20Symbol.png?raw=true";
    }

    // ------------------------------------------------------------------------------------------------------------------

    // OVERDUE / DUE SOON
    let due_soon_count = 0;

    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let next_week = new Date(today);
    next_week.setDate(today.getDate() + 7);

    tasks.forEach(function(task_obj) {

        if (task_obj.boardColumn !== "Done" && task_obj.dueDate) {

            let due_date = new Date(task_obj.dueDate);
            due_date.setHours(0, 0, 0, 0);

            if (due_date <= next_week) {
                due_soon_count++;
            }
        }
    });


}

function load_tasks() {
    // LOAD THE TASKS FROM THE "TASKS" ARRAY INTO LOCALSTORAGE UPON PAGE REFRESH
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    update_tasks_count();
}

load_tasks();
// ------------------------------------------------------------------------------------------------------------------------------
let social_btn = document.querySelectorAll(".social button");
let github_btn = document.querySelector("#github-btn");
let linkedin_btn = document.querySelector("#linkedin-btn");
let instagram_btn = document.querySelector("#instagram-btn");

social_btn.forEach(btn => {
    let social_btn_span = btn.querySelector("span");
    
    btn.addEventListener("mouseenter", function() {
        social_btn_span.textContent = "keyboard_double_arrow_right";
    });
    
    btn.addEventListener("mouseleave", function() {
        social_btn_span.textContent = "keyboard_arrow_right";
    });
});

github_btn.addEventListener("click", function() {
    window.open("https://github.com/iiiamsk/", "_blank");
});

linkedin_btn.addEventListener("click", function() {
    window.open("https://www.linkedin.com/in/shubhamkanyal/", "_blank");
});

instagram_btn.addEventListener("click", function() {
    window.open("https://www.instagram.com/iiiamsk", "_blank");
});
// ------------------------------------------------------------------------------------------------------------------------------
let cairn_github_btn = document.querySelector("#cairn-github-btn");
let cardvault_github_btn = document.querySelector("#cardvault-github-btn");

cairn_github_btn.addEventListener("click", function() {
    window.open("https://github.com/iiiamsk/Cairn-Kanban-Board", "_blank");
});

cardvault_github_btn.addEventListener("click", function() {
    window.open("https://github.com/iiiamsk/CardVault-Dynamic-Profile-Card-Manager", "_blank");
});





