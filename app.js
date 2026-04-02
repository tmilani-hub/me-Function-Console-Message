//  to copy for another project
const body = document.querySelector("body");
function eror(messageError) {
    let div = document.createElement("div");
    let p = document.createElement("p");
    div.classList.add("error");
    p.classList.add("messageError");
    p.textContent = messageError;
    div.appendChild(p);
    body.appendChild(div);
    setTimeout(() => {div.classList.add("smooth")}, 0o100);
    setTimeout(() => {div.classList.add("dispear")}, 4000);
    setTimeout(() => {div.remove()}, 6000);
};
eror("Hello World");
// do not copy for another project
const btn = document.querySelector("button");

btn.addEventListener("click", () => {
    eror(btn.textContent);
})