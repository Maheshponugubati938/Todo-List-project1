let search = document.querySelector('#search');
let addBtn = document.querySelector('#add');
let list_box = document.querySelector('.list-container');
let ul = document.createElement("ul");





let currentTask = null;
function display(){
    addBtn.addEventListener("click", (e)=>{

        if(currentTask !== null){
            currentTask.querySelector("span").textContent = search.value;
            search.value = "";
            currentTask = null;
            return;
        }
        let li = document.createElement("li");
   let span = document.createElement("span");
    span.textContent = search.value;

    let del = document.createElement("button");
    del.innerText = "delete";

    let edit = document.createElement("button")
    edit.innerText = "edit"
    
    

    let checkbox = document.createElement("input")
    checkbox.type = "checkbox";

    li.appendChild(span);
    li.appendChild(del);
    li.appendChild(edit);
    li.prepend(checkbox)

    ul.appendChild(li);
    list_box.appendChild(ul)
    search.value = "";

        let removeTask = ()=>{
            del.addEventListener("click", ()=>{
                del.parentElement.remove()
            })
        }
        removeTask()

        
        let updateTask = ()=>{
            edit.addEventListener("click", ()=>{
                currentTask = edit.parentElement;
                search.value = currentTask.querySelector("span").textContent;
                
            });
            
        }
        updateTask()

        let MarkAsDone = ()=>{
            checkbox.addEventListener("click", ()=>{
                if(checkbox.checked){
                    span.style.textDecoration = "line-through"
                }else{
                    span.style.textDecoration = "none";
                }
            })
            
        }

        MarkAsDone()
    })
}
display()


