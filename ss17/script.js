// tạo key và value
localStorage.setItem("name", "Nam")

// lấy value của key
let nameByLocal=localStorage.getItem("name")
console.log(nameByLocal);

// // xóa theo key
// localStorage.removeItem("name")

// // xóa hết
// localStorage.clear()

// cách lưu gtri là mảng hc obj

let todos=[
    {id:0, name: "chơi game", status: true},
    {id:2, name: "nghỉ game", status: false}

]
// kiểu dữ liệu JSON
localStorage.setItem("todos", JSON.stringify(todos))

let data=JSON.parse(localStorage.getItem("todos"))
console.log(data);
