//  Bài 5: Xóa thông tin cá nhân 
// Yêu cầu
// Dùng lại toàn bộ code của Bài 4, bổ sung:
// - Thêm một button "Xóa hồ sơ" ngay dưới button "Lưu thông tin"
// Chức năng cần thực hiện
// - Khi bấm "Xóa hồ sơ":
//   - Xóa key "myProfile" khỏi localStorage
//   - Xóa nội dung vùng hiển thị thông tin
//   - Hiển thị lại dòng "Chưa có thông tin cá nhân"

let savedProfile=localStorage.getItem("myProfile")
let divNone=document.getElementById("noInfor")
let divItem=document.createElement("div")
let btn =document.getElementById("btn")
let inputName=document.getElementById("name")
let inputAge=document.getElementById("age")
let divContainer=document.getElementById("showInfor")
let btnDel=document.getElementById("btnDel")
    if(savedProfile){
        divItem.innerText=`Tên: [${JSON.parse(localStorage.getItem("myProfile")).name}] | Tuổi: [${JSON.parse(localStorage.getItem("myProfile")).age}]`
        divNone.style.display="none"
        divContainer.appendChild(divItem)

    }else{
        divNone.style.display="block"
            
}

    btn.addEventListener("click",(e)=>{
        e.preventDefault()
        divNone.style.display="none"
        let obj={
            name: inputName.value,
            age: inputAge.value
        }
        localStorage.setItem("myProfile", JSON.stringify(obj))
        divItem.innerText=`Tên: [${JSON.parse(localStorage.getItem("myProfile")).name}] | Tuổi: [${JSON.parse(localStorage.getItem("myProfile")).age}]`
        divContainer.appendChild(divItem)
    })
    btnDel.addEventListener("click", (e)=>{
        e.preventDefault()
        localStorage.clear()
        divNone.style.display="block"
        divItem.innerHTML=""

    })