    const todos = [
        { id: 1, task: "Mua bánh chưng", done: false },
        { id: 2, task: "Dọn nhà đón Tết", done: false },
        { id: 3, task: "Gói bánh chưng", done: false },
        { id: 4, task: "Trang trí nhà cửa", done: false },
    ];

    localStorage.listTodo= JSON.stringify(todos)
    let renderToDos=()=>{
        let list =document.getElementById("list_todos")
        list.innerHTML=""
        todos.forEach((todo)=>{
            let ulElement =document.createElement("ul")
            ulElement.innerHTML=`
            <li><span>🌸  ${todo.task}</span> <span>${todo.done ?`<i>Đã làm</i>` : `<i>Chưa làm</i>`}</span></li>
            `
            list.appendChild(ulElement)
        })
    }
    renderToDos()
