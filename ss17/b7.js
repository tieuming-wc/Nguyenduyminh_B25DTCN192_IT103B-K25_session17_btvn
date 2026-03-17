// Bài 7: Bộ đếm đơn giản có lưu trữ
// Yêu cầu
// Tạo giao diện:
// - Một thẻ <h1> hoặc <div> hiển thị số lớn ở giữa (font-size lớn)
// - Ba nút: "+1", "-1", "Reset"
// Chức năng cần thực hiện
// - Giá trị ban đầu = 0 (hoặc giá trị đã lưu trước đó)
// - Nút +1: tăng giá trị +1 và lưu vào localStorage key "counterValue"
// - Nút -1: giảm giá trị -1 và lưu
// - Nút Reset: đặt về 0 và lưu
// - Khi load trang: đọc giá trị từ localStorage và hiển thị
let number =localStorage.getItem("num") || 0
let buttonIncrease=document.getElementById("increase")
let buttonDecrease=document.getElementById("decrease")
let buttonReset=document.getElementById("reset")
let result=document.getElementsByTagName("h1")[0]
if(number){
    result.innerText=number
}

buttonIncrease.addEventListener("click",()=>{
    number++
    result.innerText=number
    localStorage.setItem("num", JSON.stringify(number))
})

buttonDecrease.addEventListener("click",()=>{
    number--
    result.innerText=number
    localStorage.setItem("num", JSON.stringify(number))
})

buttonReset.addEventListener("click",()=>{
    number=0
    result.innerText=number
    localStorage.setItem("num", JSON.stringify(number))
})

