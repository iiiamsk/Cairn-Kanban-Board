// SIDEBAR BUTTONS
let sidebar_home_btn = document.querySelector("#sidebar-home-btn");
let sidebar_board_btn = document.querySelector("#sidebar-board-btn");
let sidebar_dashboard_btn = document.querySelector("#sidebar-dashboard-btn");
let sidebar_projects_btn = document.querySelector("#sidebar-projects-btn");
let sidebar_archive_btn = document.querySelector("#sidebar-archive-btn");
let sidebar_settings_btn = document.querySelector("#sidebar-settings-btn");

if (sidebar_home_btn) {
    sidebar_home_btn.addEventListener("click", function() {
        window.location.href = "cairn-home.html";
    })
}
if (sidebar_board_btn) {
    sidebar_board_btn.addEventListener("click", function() {
        window.location.href = "cairn-board.html";
    })
}
if (sidebar_dashboard_btn) {
    sidebar_dashboard_btn.addEventListener("click", function() {
        window.location.href = "cairn-dashboard.html";
    })
}
if (sidebar_projects_btn) {
    sidebar_projects_btn.addEventListener("click", function() {
        window.location.href = "cairn-projects.html";
    })
}
if (sidebar_archive_btn) {
    sidebar_archive_btn.addEventListener("click", function() {
        window.location.href = "cairn-archive.html";
    })
}
if (sidebar_settings_btn) {
    sidebar_settings_btn.addEventListener("click", function() {
        window.location.href = "cairn-settings.html";
    })
}



