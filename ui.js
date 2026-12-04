export function menu(){
    const menu = document.querySelector("#menu");
    const mobileNav = document.querySelector("#mobileNav");
     
    menu.addEventListener("click", e=>{
        mobileNav.classList.toggle("hidden");
        mobileNav.classList.toggle("flex");
    })
}