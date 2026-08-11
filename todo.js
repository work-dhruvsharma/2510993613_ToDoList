const inputBox=document.getElementById("Input")
const addTask=document.getElementById("button")
const list=document.getElementById("ul")
let todos=[];
function addtodo(){
    const task=inputBox.value.trim();
    if(task==""){
        alert("Enter Some Value");
        return
    }
    todos.push(task)
    inputBox.value="";
    rendertodo()
}
function createList(item,index){
    const li=document.createElement("li");
    li.innerText=item;
    const deletion=document.createElement("button")
    deletion.innerText="Delete";
    deletion.addEventListener("click",()=>{
        deleteList(index);
    })
    li.appendChild(deletion)
    return li;
}
function deleteList(index){
    todos.splice(index,1);
    rendertodo()
}
function rendertodo() {
    list.innerHTML = "";

    todos.forEach((item, index) => {
        const li = createList(item, index);
        list.appendChild(li);
    });
}

addTask.addEventListener("click",addtodo)