// Bài 4: Lưu thông tin cá nhân dạng object
// Yêu cầu
// Tạo form gồm:
// - Input text: tên (placeholder: "Họ và tên")
// - Input number: tuổi (placeholder: "Tuổi")
// - Button: "Lưu thông tin"
// Dưới form có một vùng hiển thị thông tin 
// Chức năng cần thực hiện
// - Khi bấm "Lưu thông tin":
//   - Lấy giá trị tên và tuổi
//   - Tạo object { name: "...", age: ... }
//   - Chuyển object thành JSON và lưu vào localStorage với key "myProfile"
//   - Hiển thị ngay: "Tên: [tên] | Tuổi: [tuổi]"
// - Khi trang load:
//   - Đọc và parse JSON từ "myProfile"
//   - Nếu có dữ liệu → hiển thị thông tin
//   - Nếu không → hiển thị "Chưa có thông tin cá nhân"
let savedProfile=localStorage.getItem("myProfile")
let divNone=document.getElementById("noInfor")
let divItem=document.createElement("div")
let btn =document.getElementById("btn")
    let inputName=document.getElementById("name")
    let inputAge=document.getElementById("age")
    let divContainer=document.getElementById("showInfor")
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
