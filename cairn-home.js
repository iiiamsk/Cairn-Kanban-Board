let navbar_btn = document.querySelector("#navbar-btn");
let launch_board_btn = document.querySelector("#launch-board-btn");
let view_dashboard_btn = document.querySelector("#view-dashboard-btn");
let view_board_btn = document.querySelector("#view-board-btn");

if (navbar_btn) {
    navbar_btn.addEventListener('click', function() {
        window.location.href = "cairn-board.html";
    });
}

launch_board_btn.addEventListener('click', function() {
    window.location.href = "cairn-board.html";
});

view_dashboard_btn.addEventListener('click', function() {
    window.location.href = "cairn-dashboard.html";
});

view_board_btn.addEventListener("click", function() {
    window.location.href  = "cairn-board.html";
})

// -----------------------------------------------------------------------------------------------------------------------------
let home_nav_menu_btn = document.querySelector("#home-nav-menu-btn");
let navbar = document.querySelector(".navbar");
let collapsible_navbar = document.querySelector(".collapsible-navbar");

let collapsible_nav_home_btn = document.querySelector("#collapsible-nav-home-btn");
let collapsible_nav_dashboard_btn = document.querySelector("#collapsible-nav-dashboard-btn");
let collapsible_nav_board_btn = document.querySelector("#collapsible-nav-board-btn");
let collapsible_nav_projects_btn = document.querySelector("#collapsible-nav-projects-btn");
let collapsible_nav_close_btn = document.querySelector("#collapsible-nav-close-btn");
 
home_nav_menu_btn.addEventListener("click", function() {
    collapsible_navbar.style.display = "flex";
    navbar.style.display = "none";
});

collapsible_nav_home_btn.addEventListener("click", function() {
    window.location.href = "cairn-home.html";
});
collapsible_nav_dashboard_btn.addEventListener("click", function() {
    window.location.href = "cairn-dashboard.html";
});
collapsible_nav_board_btn.addEventListener("click", function() {
    window.location.href = "cairn-board.html";
});
collapsible_nav_projects_btn.addEventListener("click", function() {
    window.location.href = "cairn-projects.html";
});

collapsible_nav_close_btn.addEventListener("click", function() {
    collapsible_navbar.style.display = "none";
    navbar.style.display = "flex";
});





