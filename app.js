//  to copy for another project
const body = document.querySelector("body");
function eror(messageerror) {
    let div = document.createElement("div");
    let p = document.createElement("p");
    div.classList.add("error");
    p.classList.add("messageError");
    p.textContent = messageerror;
    div.appendChild(p);
    body.appendChild(div);
    setTimeout(() => {div.classList.add("smooth")}, 0o100);
    setTimeout(() => {div.classList.add("dispear")}, 8000);
    setTimeout(() => {div.remove()}, 11000);
};
eror("Hello World");
// do not copy for another project
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
    eror("Hello World");
})