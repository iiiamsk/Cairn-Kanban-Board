// ------------------------------------------------------------------------------------------------------------------
// OPEN "ADD TO-DO CARDS" FORM
let add_todo_cards_btn = document.querySelector("#add-todo-cards-btn");
let add_doing_cards_btn = document.querySelector("#add-doing-cards-btn");
let add_done_cards_btn = document.querySelector("#add-done-cards-btn");
let create_task_form = document.querySelector("#create-task-form");
let close_create_task_form_btn = document.querySelector("#close-create-task-form-btn");
let cancel_create_task_btn = document.querySelector("#cancel-create-task-btn");
let task_created_toaster_msg = document.querySelector(".task-created-toaster-msg");
let task_edited_toaster_msg = document.querySelector(".task-edited-toaster-msg");
let task_deleted_toaster_msg = document.querySelector(".task-deleted-toaster-msg");
let task_dragged_toaster_msg = document.querySelector(".task-dragged-toaster-msg");
let header_add_tasks_btn = document.querySelector("#header-add-tasks-btn");

// A SINGLE "tasks" ARRAY INSTEAD OF 3 FOR EACH BOARD(TO/DO, DOING, DONE) HELPS IN EASIER TRANSFER OF CARDS FROM ONE BOARD TO ANOTHER
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let all_tasks_btn = document.querySelector("#all-tasks-btn");
let high_priority_tasks_btn = document.querySelector("#high-priority-tasks-btn");
let due_tasks_btn = document.querySelector("#due-tasks-btn");
let pinned_tasks_btn = document.querySelector("#pinned-tasks-btn");

let toolbarButtons = document.querySelectorAll(".toolbar button");
let current_filter = "all";

let edit_task_btn = document.querySelector("#edit-task-btn");
let edit_task_form = document.querySelector("#edit-task-form");
let delete_task_btn = document.querySelector("#delete-task-btn");
let close_edit_task_form_btn = document.querySelector("#close-edit-task-form-btn");

// --------------------------------------------------------------------------------------------------------

// --------------------------------------------------------------------------------------------------------
let selected_task_obj = null;

// REFERENCE TO ALL THE BOARDS FOR "DRAG-DROP" FEATURE IMPLEMENTATION
let allBoards = document.querySelectorAll(".board");
let dragged_task_obj = null;


add_todo_cards_btn.addEventListener("click", function() {
    create_task_form.setAttribute("style", "display: flex");
});
add_doing_cards_btn.addEventListener("click", function() {
    create_task_form.setAttribute("style", "display: flex");
});
header_add_tasks_btn.addEventListener("click", function() {
    create_task_form.setAttribute("style", "display: flex");
});
add_done_cards_btn.addEventListener("click", function() {
    create_task_form.setAttribute("style", "display: flex");
});

close_create_task_form_btn.addEventListener("click", function() {
    create_task_form.setAttribute("style", "display: none");
});

close_edit_task_form_btn.addEventListener("click", function() {
    edit_task_form.setAttribute("style", "display: none");
});

cancel_create_task_btn.addEventListener("click", function() {
    create_task_form.setAttribute("style", "display: none");
});

document.addEventListener('keydown', (event) => {
    if (event.key === "Escape") {
        create_task_form.style.display = "none";
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === "Escape") {
        edit_task_form.style.display = "none";
    }
});



// ------------------------------------------------------------------------------------------------------------------
// CREATE THE FUNCTIONS FOR LOCALSTORAGE PERSISTENCE LOGIC OF THE TASKS
function save_tasks() {
    // SAVES THE TASKS CREATED INTO LOCALSTORAGE

    // JSON.stringify() converts the JS array(TASKS) into a string which localStorage can use to store values in
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function update_tasks_count() {
    // UPDATE COUNT OF TASKS
    let total_todo_count = document.querySelector("#total-todo-count");
    let total_doing_count = document.querySelector("#total-doing-count");
    let total_done_count = document.querySelector("#total-done-count");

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
    total_todo_count.textContent = todo_count;
    total_doing_count.textContent = doing_count;
    total_done_count.textContent = done_count;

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

    // _____________________________________________________________________________________________
    // UPDATE THE NAVBAR COUNT VALUES  
    let board_header_tasks_count = document.querySelector("#board-header-tasks-count");
    let board_header_done_count = document.querySelector("#board-header-done-count");
    let board_header_due_count = document.querySelector("#board-header-due-count");
    board_header_tasks_count.textContent = tasks_count;
    board_header_done_count.textContent = done_count;
    board_header_due_count.textContent = doing_count;
}

function load_tasks() {
    // LOAD THE TASKS FROM THE "TASKS" ARRAY INTO LOCALSTORAGE UPON PAGE REFRESH
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    
    // Clear existing cards before rendering.
    document.querySelectorAll(".task-manager").forEach(function(manager) {
        manager.textContent = "";
    });

    // load_tasks();
    tasks.forEach(function(task_obj) {
        render_tasks(task_obj);
    });

    update_tasks_count();
}

function render_tasks(task_obj) {
    // CONVERT THE SAVED "TASKS" ARRAY(FROM LOCALSTORAGE) INTO REAL CARDS
    // REFERENCE TO THE TASK-MANAGER SECTION TO PUSH ALL THE TASKS IN
    let boardId = {
        "To-Do": "to-do",
        "Doing": "doing",
        "Done": "done"
    };
        // let task_manager = document.querySelector(`#${boardId[this.selectedBoardColumn]} .task-manager`);
        // let task_manager = document.querySelector(".task-manager");
    let task_manager = document.querySelector(`#${boardId[task_obj.boardColumn]} .task-manager`);
    if (!task_manager) {
        console.error("Task manager not found:", task_obj.boardColumn);
        return;
    }


    // CREATE TASK ELEMENTS
    let task = document.createElement("div");
    let top = document.createElement("div");
    let left = document.createElement("div");
    let task_categories = document.createElement("div");
    let task_category = document.createElement("div");
    let right = document.createElement("div");
    let priority = document.createElement("div");
    let status_circle = document.createElement("span");
    let task_priority = document.createElement("h1");
    let task_star = document.createElement("span");
    let middle = document.createElement("div");
    let task_title = document.createElement("h1");
    let task_info = document.createElement("h2");
    let bottom = document.createElement("div");
    let task_deadline = document.createElement("h1");
        
    // ADD CSS TO TASK ELEMENTS
    task.classList.add("task");
    top.classList.add("top");
    left.classList.add("left");
    task_categories.classList.add("task-categories");
    // task_category.classList.add("task-category");
    task_obj.categories.forEach(function(category) {
        let category_element = document.createElement("h1");
        category_element.classList.add("task-category");
        category_element.textContent = category;
        task_categories.appendChild(category_element);
    });

    right.classList.add("right");
    priority.classList.add("priority");
    status_circle.classList.add("status-circle");
    task_priority.classList.add("task-priority");

    task_star.classList.add("material-symbols-outlined");
    task_star.id = "task-star";
            
    middle.classList.add("middle");
    task_title.classList.add("task-title");
    task_info.classList.add("task-info");
    bottom.classList.add("bottom");
    task_deadline.classList.add("task-deadline");

    // ADD DATA TO TASK ELEMENTS FROM TASK OBJECT
    task_title.textContent = task_obj.title;
    // task_category.textContent = task_obj.selectedCategoriesValue;
    task_priority.textContent = task_obj.priority;
    task_deadline.textContent = task_obj.dueDate;
    task_info.textContent = task_obj.description;
    task_star.textContent = "kid_star";

    if (task_obj.isPinned) {
        task_star.style.color = getComputedStyle(document.documentElement).getPropertyValue("--accent");
        task_star.style.fontVariationSettings = "'FILL' 1";
    }
/* 
    console.log(`Task title: ${task_obj.title}`);
    console.log(`Categories value: ${task_obj.categories}`);
    console.log(`Priority: ${task_obj.priority}`);
    console.log(`Deadline: ${task_obj.dueDate}`);
    console.log(`Description: ${task_obj.description}`);
 */
    left.appendChild(task_categories);
    // task_categories.appendChild(task_category);
    right.appendChild(priority);
    right.appendChild(task_star);
    priority.appendChild(status_circle);
    priority.appendChild(task_priority);

    top.appendChild(left);
    top.appendChild(right);

    middle.appendChild(task_title);
    middle.appendChild(task_info);

    bottom.appendChild(task_deadline);

    task.appendChild(top);
    task.appendChild(middle);
    task.appendChild(bottom);

    task_manager.appendChild(task);

    task.addEventListener("click", function() {
        console.log("Task clicked!");
        console.log("Entering OPEN TASK VIEW mode...");
        console.log(task_obj);

        open_task_view(task_obj);
    });
    
    drag_tasks(task, task_obj);
}

function open_task_view(task_obj) {
    let boardId = {
        "To-Do": "to-do",
        "Doing": "doing",
        "Done": "done"
    };

    selected_task_obj = task_obj;

    let task_title = document.querySelector(".open-task-view-title");
    let task_description = document.querySelector(".open-task-view-subtitle");
    let task_category = document.querySelector(".open-task-view-category");

    let open_task_view_board = document.querySelector("#open-task-view-board");
    let open_task_view_priority = document.querySelector("#open-task-view-priority");
    let open_task_view_date = document.querySelector("#open-task-view-date");
    let open_task_view_subtasks = document.querySelector(".open-task-view-subtasks");

    task_category.textContent = "";
    open_task_view_subtasks.textContent = "";

    let close_open_task_view_btn = document.querySelector("#close-open-task-view-btn");
    let open_task_view = document.querySelector(".open-task-view");

    // UPDATE THE DATA OF THESE ELEMENTS FROM OUR "TASK_OBJ"
    task_title.textContent = task_obj.title;
    task_description.textContent = task_obj.description;
    task_obj.categories.forEach(function(category) {
        let category_element = document.createElement("h1");

        category_element.classList.add("open-task-view-category-tag");
        category_element.textContent = category;
        task_category.appendChild(category_element);
    });

    task_obj.subTasks.forEach(function(subTask) {

        if (!subTask.title || subTask.title.trim() === "") {
            return;
        }

        let subtask_checkbox = document.createElement("input");
        let subtask_title = document.createElement("span");

        subtask_checkbox.type = "checkbox";
        subtask_checkbox.checked = subTask.completed;
        subtask_title.textContent = subTask.title;

        open_task_view_subtasks.appendChild(subtask_checkbox);
        open_task_view_subtasks.appendChild(subtask_title);
    });

    open_task_view_board.textContent = task_obj.boardColumn;
    open_task_view_priority.textContent = task_obj.priority;
    open_task_view_date.textContent = task_obj.dueDate;


    // APPLY CSS TO THESE ELEMENTS


    open_task_view.style.display = "flex";
    open_task_view_subtasks.classList.add(".open-task-view-subtasks");

    close_open_task_view_btn.addEventListener("click", function() {
        open_task_view.style.display = "none";
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === "Escape") {
            open_task_view.style.display = "none";
        }
    });

    edit_tasks(task_obj);
    delete_task(task_obj);
}

function filter_tasks() {
    let filtered_tasks = [];

    // CLEAR EXISTING TASK CARDS
    document.querySelectorAll(".task-manager").forEach(function(manager) {
        manager.textContent = "";
    });

   
    if (current_filter === "all") {
        filtered_tasks = tasks;
    }

    else if (current_filter === "high") {
        filtered_tasks = tasks.filter(function(task) {
            return task.priority === "High";
        });
    }
    else if (current_filter === "due") {
        let today = new Date();
        today.setHours(0, 0, 0, 0);

        filtered_tasks = tasks.filter(function(task) {
            let task_dueDate = new Date(task.dueDate);
            task_dueDate.setHours(0, 0, 0, 0);

            return task_dueDate < today;
        });
    }

    else if (current_filter === "pinned") {
        filtered_tasks = tasks.filter(function(task) {
            return task.isPinned === true;
        });
    }


    filtered_tasks.forEach(function(task_obj) {
        render_tasks(task_obj);
    });
    update_filtered_tasks_count(filtered_tasks);
}


function update_filtered_tasks_count(filtered_tasks) {
    // UPDATE COUNT OF TASKS

    let total_todo_count = document.querySelector("#total-todo-count");
    let total_doing_count = document.querySelector("#total-doing-count");
    let total_done_count = document.querySelector("#total-done-count");

    let todo_count = 0;
    let doing_count = 0;
    let done_count = 0;

    filtered_tasks.forEach(function(task_obj) {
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
    total_todo_count.textContent = todo_count;
    total_doing_count.textContent = doing_count;
    total_done_count.textContent = done_count;

    
}

function edit_tasks(task_obj) {
    edit_task_btn.addEventListener("click", function() {
        console.log("Entering EDIT TASK mode...");
        console.log(task_obj);
        edit_task_form.style.display = "flex";
    });
    save_tasks();
}

function delete_task(task_obj) {
    let open_task_view = document.querySelector(".open-task-view"); 
    delete_task_btn.addEventListener("click", function() {
        console.log("DELETING the task...")
        console.log(task_obj);
        tasks = tasks.filter(task => task != task_obj);

        save_tasks();
        // render_tasks();

        task_deleted_toaster_msg.style.display = "flex";
        open_task_view.style.display = "none";

        setTimeout(function() {
            task_deleted_toaster_msg.style.display = "none";
        }, 2500);
    });
}

// ------------------------------------------------------DRAG TASKS FEATURE------------------------------------------------------
function drag_tasks(task, task_obj) {
    task.draggable = true;

    task.addEventListener("dragstart", (e) => {
        console.log("Card drag started!");
        console.log(task_obj.boardColumn);

        // SET THE TASK WHICH IS BEING DRAGGED OVER, AS THE "dragged_task_obj" WHICH WILL BE USED INSIDE "drop" EVENT 
        dragged_task_obj = task_obj;
    });
    
    
    // load_tasks();
    // render_tasks();
    
}

let boardNames = {
    "to-do": "To-Do",
    "doing": "Doing",
    "done": "Done"
};

allBoards.forEach(board => {
    board.addEventListener("dragover", (e) => {
        // BY DEFAULT, BROWSERS DON'T ALLOW OBJECTS TO BE RECEIVE DROPS. PREVENTING THIS ALLOWS THE OBJECTS(BOARDS IN THIS SCENARIO) TO RECEIVE ELEMENTS(TASKS) BEING DROPPED OVER TO THEM-TO MAKE AN ELEMENT A VALID "DROP TARGET"
        e.preventDefault();
    });

    board.addEventListener("drop", (e) => {
        // drop event works on the element "receiving" the drop object
        e.preventDefault();

        let targetBoard = e.target.closest(".board");
        if (!targetBoard) return;
            
        let targetBoardName = boardNames[targetBoard.id];
        if (!targetBoardName) return;

        dragged_task_obj.boardColumn = targetBoardName;
        task_dragged_toaster_msg.style.display = "flex";
        setTimeout(() => {
            task_dragged_toaster_msg.style.display = "none";
        }, 2500);

        window.location.reload();
        


        save_tasks();
    });
});
    


// ------------------------------------------------------------------------------------------------------------------
// EXTRACT "ADD TO-DO CARDS" FORM DETAILS
create_task_form.addEventListener("submit", function(dets) {
    dets.preventDefault();

    // VALUE OF SELECTED BOARD COLUMN RADIO BTN OPTION(TO-DO/DOING/DONE) 
    let selectedBoardColumn = document.querySelector('input[name="boardColumn"]:checked').value;
    let selectedTaskTitle = document.querySelector("#task-title-input").value;

    let add_task_label_btn = document.querySelector("#add-task-label-btn");
    let selectedCategories = document.querySelectorAll(".category-options input[type=checkbox]:checked");
    let selectedCategoriesValue = [];
/* 
    let create_label_form = document.querySelector("#create-label-form");

    add_task_label_btn.addEventListener("click", function() {
        let h1 = document.createElement("h1");
        // h1.textContent = 
        create_label_form.setAttribute("style", "display: flex");
    })
 */
    selectedCategories.forEach(function(category) {
        selectedCategoriesValue.push(category.value);
    });

    let selectedPriority = document.querySelector(".priority-options input[type=radio]:checked").value;
    let selectedDueDate = document.querySelector("#task-due-date").value;
    let selectedDescription = document.querySelector("#task-description").value;
    let selectedSubTasks = document.querySelectorAll("#subtask-list .subtask-item");
    let selectedSubTasksValue = [];

    selectedSubTasks.forEach(function(subTask) {
        let subTaskTitle = subTask.querySelector("input[type=text]").value.trim();
        let subTaskCompleted = subTask.querySelector("input[type=checkbox]").checked;

        if (subTaskTitle != "") {
            selectedSubTasksValue.push(
                {
                    title: subTaskTitle,
                    status: subTaskCompleted
                });
        }
    });

    let taskPinnedStatus = document.querySelector("#task-pinned").checked;

    // console.log(selectedBoardColumn, selectedTaskTitle, selectedCategoriesValue, selectedPriority, selectedDueDate, selectedDescription, selectedSubTasksValue, selectedSubTasks, taskPinnedStatus);

    let create_task_dets = {selectedBoardColumn,
        selectedTaskTitle, 
        selectedCategoriesValue, 
        selectedPriority, 
        selectedDueDate, 
        selectedDescription, 
        selectedSubTasksValue, 
        selectedSubTasks, 
        taskPinnedStatus, 

        create_task: function() {
            // console.log(this.selectedBoardColumn, this.selectedTaskTitle, this.selectedCategoriesValue, this.selectedPriority, this.selectedDueDate, this.selectedDescription, this.selectedSubTasksValue, this.selectedSubTasks, this.taskPinnedStatus);

           

            let task_obj = {
                // A BUILT-IN JS METHOD TO GENERATE A CRYPTOGRAPHICALLY STRONG, RANDOM VERSION-4 UUID(36 CHARACTERS STRING)
                id: crypto.randomUUID(),
                boardColumn: this.selectedBoardColumn, 
                title: this.selectedTaskTitle,
                categories: this.selectedCategoriesValue, 
                priority: this.selectedPriority,
                dueDate: this.selectedDueDate, 
                description: this.selectedDescription, 
                subTasks: this.selectedSubTasksValue,
                isPinned: this.taskPinnedStatus
            };
            tasks.push(task_obj);
            save_tasks();
            render_tasks(task_obj);
            update_tasks_count();
        }
    
    };
    create_task_dets.create_task();
    create_task_form.setAttribute("style", "display: none");
    

    task_created_toaster_msg.style.display = "flex";

    setTimeout(function() {
        task_created_toaster_msg.style.display = "none";
    }, 2500);
    // console.log(create_task_dets);
})

// ------------------------------------------------------------------------------------------------------------------
// EDIT CARD FORM DETAILS
// ------------------------------------------------------------------------------------------------------------------
edit_task_form.addEventListener("submit", function(event) {
    event.preventDefault();

    let open_task_view = document.querySelector(".open-task-view"); 

    // Extract updated input values
    let updated_title = document.querySelector("#edit-task-title-input").value;
    let updated_description = document.querySelector("#edit-task-description").value;
    let updated_due_date = document.querySelector("#edit-task-due-date").value;
    let updated_priority = document.querySelector("#edit-task-form .priority-options input[type=radio]:checked").value;

    console.log(selected_task_obj);

    selected_task_obj.title = updated_title;
    selected_task_obj.description = updated_description;
    selected_task_obj.dueDate = updated_due_date;
    selected_task_obj.priority = updated_priority;

    // SAVE CHANGES
    save_tasks();

    edit_task_form.style.display = "none";
    open_task_view.style.display = "none";

    task_edited_toaster_msg.style.display = "flex";

    setTimeout(function() {
        task_edited_toaster_msg.style.display = "none";
    }, 2500);
});
// ------------------------------------------------------------------------------------------------------------------
// ------------------------------------------------------------------------------------------------------------------


toolbarButtons.forEach(button => {
    button.addEventListener("click", () => {
        // SET THE CURRENT FILTER
        if (button.id === "all-tasks-btn") {
            current_filter = "all";
        }

        else if (button.id === "high-priority-tasks-btn") {
            current_filter = "high";
        }

        else if (button.id === "due-tasks-btn") {
            current_filter = "due";
        }

        else if (button.id === "pinned-tasks-btn") {
            current_filter = "pinned";
        }

        // REMOVE "active" CLASS FROM EVERY BUTTON INSIDE TOOLBAR
        toolbarButtons.forEach(btn => btn.classList.remove("active"));

        // ONLY KEEP THE "active" CLASS INSIDE THE BUTTON WHICH IS BEING PRESSED
        button.classList.add("active");

        filter_tasks();
    });
    // filter_tasks();
});
// ------------------------------------------------------------------------------------------------------------------
load_tasks();
// edit_tasks();
// drag_tasks();
// ------------------------------------------------------------------------------------------------------------------


// ------------------------------------------------------------------------------------------------------------------






