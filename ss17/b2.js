let count= localStorage.getItem("visitCount") || 0
let p=document.getElementById("p")


window.addEventListener("load",()=>{
    count++
    localStorage.setItem("visitCount", count)
    p.innerText=`Đã load ${count} lần `
})