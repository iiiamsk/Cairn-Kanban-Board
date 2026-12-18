// -------------------------------------------------------SIDEBAR TRACKER-------------------------------------------------------

// LOAD THE TASKS FROM THE "TASKS" ARRAY INTO LOCALSTORAGE UPON PAGE REFRESH
tasks = JSON.parse(localStorage.getItem("tasks")) || [];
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
    // UPDATE TASK DISTRIBUTION PIE CHART
    update_pie_chart(todo_count, doing_count, done_count);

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
    
    if (sidebar_tracker_done) {
        sidebar_tracker_done.textContent = done_count;
    }
    if (sidebar_tracker_total) {
        sidebar_tracker_total.textContent = tasks_count;
    }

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
    // LOGIC OF COLLECTION-1'S COLLECTION SPAN TAGS COUNT UPDATE
 
    let collection_counts = document.querySelectorAll(".collection .collection-count span");

    // TOTAL TASKS
    if (collection_counts[0]) {
        collection_counts[0].textContent = tasks_count;
    }

    // TASKS IN PROGRESS
    if (collection_counts[1]) {
        collection_counts[1].textContent = doing_count;
    }

    // COMPLETED TASKS
    if (collection_counts[2]) {
        collection_counts[2].textContent = done_count;
    }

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

    if (collection_counts[3]) {
        collection_counts[3].textContent = due_soon_count;
    }

}

function load_tasks() {
    // LOAD THE TASKS FROM THE "TASKS" ARRAY INTO LOCALSTORAGE UPON PAGE REFRESH
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    update_tasks_count();
}

load_tasks();
// ------------------------------------------------------------------------------------------------------------------------------

// ------------------------------------------------------- DASHBOARD COLLECTION COUNTS -------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------PIE CHART COUNT--------------------------------------------------

function update_pie_chart(todo_count, doing_count, done_count) {

    if (!task_chart) {

        task_chart = new CanvasJS.Chart("chartContainer", {

            animationEnabled: true,

            title: {
                text: "Task Distribution",
                fontSize: 20
            },

            legend: {
                horizontalAlign: "center",
                verticalAlign: "bottom"
            },

            data: [{
                type: "pie",
                showInLegend: true,
                indexLabel: "{label}: {y}",
                legendText: "{label}",

                dataPoints: [
                    { y: todo_count, label: "TO-DO", color: "#E8B86D" },
                    { y: doing_count, label: "DOING", color: "#7195C8" },
                    { y: done_count, label: "DONE", color: "#80B58A" }
                ]
            }]
        });

        task_chart.render();
    }

    else {

        task_chart.options.data[0].dataPoints = [
            { y: todo_count, label: "TO-DO", color: "#E8B86D" },
            { y: doing_count, label: "DOING", color: "#7195C8" },
            { y: done_count, label: "DONE", color: "#80B58A" }
        ];

        task_chart.render();
    }
}
// ------------------------------------------------------------------------------------------------------------------------------

// ------------------------------------------------------- CAIRN GROWTH TRAJECTORY AREA CHART -------------------------------------------------------

function create_growth_chart() {

    let growth_chart = new CanvasJS.Chart("growthChartContainer", {

        animationEnabled: true,

        backgroundColor: "transparent",

        title: {
            text: "",
        },

        axisX: {
            title: "WEEKLY JOURNEY",
            titleFontSize: 12,
            titleFontWeight: "normal",
            lineColor: "#D9DDD9",
            tickColor: "#D9DDD9",
            labelFontColor: "#777777",
            labelFontSize: 12,
            interval: 1
        },

        axisY: {
            title: "",
            includeZero: true,
            gridColor: "#EAEDEA",
            gridThickness: 1,
            lineThickness: 0,
            tickLength: 0,
            labelFontColor: "#777777",
            labelFontSize: 12,
            minimum: 0
        },

        data: [{
            type: "area",

            color: "#80B58A",
            fillOpacity: 0.25,

            lineColor: "#80B58A",
            lineThickness: 3,

            markerSize: 7,
            markerColor: "#80B58A",
            markerBorderColor: "#FFFFFF",
            markerBorderThickness: 2,

            dataPoints: [

                { label: "W1", y: 2 },
                { label: "W2", y: 3 },
                { label: "W3", y: 4 },
                { label: "W4", y: 3 },
                { label: "W5", y: 5 },
                { label: "W6", y: 7 },
                { label: "W7", y: 9 }

            ]
        }]

    });

    growth_chart.render();

}

// CREATE THE AREA CHART
create_growth_chart();

// ------------------------------------------------------------------------------------------------------------------------------



// ------------------------------------------------------------------------------------------------------------------------------

