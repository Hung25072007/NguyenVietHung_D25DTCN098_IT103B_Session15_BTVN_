
function addTask(){

    let task = document.getElementById("task").value;

    if(task == ""){
        alert("Vui lòng nhập nhiệm vụ");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${task}
        <button class="delete" onclick="deleteTask(this)">X</button>
    `;

    document.getElementById("list").appendChild(li);

    document.getElementById("task").value="";
}

function deleteTask(btn){

    let confirmDelete = confirm("Bạn có chắc muốn xóa?");

    if(confirmDelete){
        btn.parentElement.remove();
    }