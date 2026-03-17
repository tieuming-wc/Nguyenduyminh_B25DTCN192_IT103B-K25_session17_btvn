// Bài 3: Chuyển đổi Dark/Light mode cơ bản
// Yêu cầu
// Tạo một trang có:
// - Một nút button "Chuyển theme"
// - CSS ban đầu: body nền trắng, chữ đen
// Chức năng cần thực hiện
// 1. Khi bấm nút:
//   - Nếu đang là light → chuyển sang dark (nền đen, chữ trắng)
//   - Nếu đang là dark → chuyển về light
//   - Lưu trạng thái hiện tại vào localStorage với key "theme" (giá trị: "light" hoặc "dark")
// 2. Khi trang load:
//   - Đọc giá trị "theme" từ localStorage
//   - Áp dụng đúng theme đã lưu (nếu chưa lưu thì mặc định là "light")
// Kết quả mong đợi
// Theme được giữ nguyên sau khi refresh hoặc đóng/mở trình duyệt.


let theme=localStorage.getItem("theme") || "light"

let buttonTheme=document.getElementById("theme")
let body=document.getElementsByTagName("body")[0]

    if(theme=="light"){
        body.style.backgroundColor="white"
        body.style.color="black"
    }else{ 
        body.style.backgroundColor="black"
        body.style.color="white"
    }

buttonTheme.addEventListener("click",()=>{
    if(theme=="light"){
        theme="dark"
        localStorage.setItem("theme", "dark")
        body.style.backgroundColor="black"
        body.style.color="white"
    }else{
        theme="light"
        localStorage.setItem("theme", "light")  
        body.style.backgroundColor="white"
        body.style.color="black"
    }
})