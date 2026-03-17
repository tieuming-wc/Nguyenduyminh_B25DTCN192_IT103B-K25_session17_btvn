const initialTodos = [
  { id: 1, task: "Mua bánh chưng", done: false },
  { id: 2, task: "Dọn nhà đón Tết", done: false },
  { id: 3, task: "Gói bánh chưng", done: false },
  { id: 4, task: "Trang trí nhà cửa bằng hoa mai, hoa đào", done: false },
  { id: 5, task: "Mua phong bao lì xì", done: false },
  { id: 6, task: "Chuẩn bị mâm ngũ quả", done: false },
];

let divContainer=document.getElementById("list_toDo")
let render=()=>{
    divContainer.innerHTML=""
    initialTodos.forEach((el)=>{
        let divItem=document.createElement("div")
        divItem.classList.add("todo_item")
        divItem.innerHTML=`
        <input type="checkbox"><label>${el.task}</label>
        `
        
    })

}