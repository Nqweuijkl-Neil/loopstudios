let menu = document.getElementById("menu");
let btn = document.getElementById("menu-btn");
btn.addEventListener("click", navToggle);

function navToggle() {
    btn.classList.toggle("open");
    menu.classList.toggle("flex");
    menu.classList.toggle("hidden");
    // if (!btn.classList.contains("open")) {
    //     btn.classList.add("open");
    //     menu.classList.add("flex");
    //     menu.classList.remove("hidden");
    // } else {
    //     let close = btn.classList.remove("open");
    //     menu.classList.add("hidden");
    //     menu.classList.remove("flex");
    // }
}

window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
        btn.classList.remove("open");
        menu.classList.remove("flex");
        menu.classList.add("hidden");
    }
});
