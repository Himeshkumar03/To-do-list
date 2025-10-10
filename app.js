console.log("java connected")

var editIndex = null;

var task = [] ;

var input = document.getElementById("inputtask")

function addTask(){

    var text = input.value.trim()

    if(text === "" ){

        alert("write something to add task");

        return
    }

    if(editIndex !== null){
        task[editIndex]=text
        editIndex = null
    }else{task.push(text)}

input.value = "" ;

console.log(task)

showtask();

}
function showtask(){

var list = document.getElementById("tasklist")

list.innerHTML = "" ;

     for(var i = 0; i < task.length; i++){
         list.innerHTML += `<li>${task[i]}
                <div class="firstclass">
                <button onclick="deleteTask(${i})" >Delete</button><button onclick="editTask(${i})" class="style1">Edit</button>
            </div>
        </li>`
 
        
     }

    }

function deleteTask(i){

task.splice(1,i);

showtask();
}

function editTask(i){
    
    var update = document.getElementById("inputtask");

    update.value = task[i]

    editIndex = i




}
