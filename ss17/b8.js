// i 8: Lưu nháp nội dung textarea
// Yêu cầu
// Tạo:
// - Tiêu đề <h2>Viết gì đó...</h2>
// - Một <textarea> lớn (rows="10" cols="60")
// - (Tùy chọn) một button "Xóa nháp"
// Chức năng cần thực hiện
// - Mỗi khi người dùng gõ (sự kiện input): tự động lưu nội dung textarea vào localStorage key "draft"
// - Khi trang load: nếu có dữ liệu trong "draft" → điền sẵn vào textarea
// - (Tùy chọn) Nút "Xóa nháp": xóa key "draft" và làm trống textarea

let textarea=document.getElementsByTagName("textarea")[0]
let button=document.getElementById("reset")
let result=localStorage.getItem("draft") || ""

textarea.value=result

textarea.addEventListener("input",()=>{
    localStorage.setItem("draft", textarea.value)
})
button.addEventListener("click",()=>{
    localStorage.clear()
    textarea.value=""
})