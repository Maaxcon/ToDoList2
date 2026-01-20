let mas_todo = [];
let q = document.querySelector(".q")
const input = document.createElement("input");
const but_todo_add = document.createElement("button");
const div = document.createElement("div");
const ul = document.createElement("ul");
div.className = 'div_in_ul'
q.append(input, but_todo_add, div);
div.appendChild(ul);

input.className = "input_todo";
input.placeholder = "Справа";
input.type = "text";

but_todo_add.className = "but_todo_add";
but_todo_add.textContent = "Додати";
but_todo_add.style.borderRadius = "5px";
but_todo_add.style.width = "120px";
but_todo_add.style.marginLeft = "30px";
ul.style.marginLeft = "50px"
ul.className = "ul_sortable"

const sortable = new Sortable(ul, {
    animation: 150,
    
    draggable: "div",
    
   
});

let krest = document.querySelector(".krest")
let lyst_done = document.querySelector(".lyst_done")
let done_todo = document.querySelector(".done_todo")

// ===== ФУНКЦІЯ СТВОРЕННЯ ЗАДАЧІ =====
function createTodo(text) {
    const li = document.createElement("li");
    const check = document.createElement("input");
    const div_in_ul = document.createElement("div");
    const img = document.createElement("img");
    
    
    div_in_ul.append(check, li, img);
    ul.appendChild(div_in_ul);

    check.type = "checkbox";
    li.textContent = text;
    li.style.color = "red";
    li.style.fontSize = "25px";

    div_in_ul.style.display = "flex";
    div_in_ul.style.alignItems = "center";
    div_in_ul.style.gap = "10px";

    img.src = "bak.png";
    img.style.width = "16px";
    img.style.height = "16px";
    img.style.cursor = "pointer";

    const now = new Date();

const year = now.getFullYear();
const month = String(now.getMonth() + 1).padStart(2, '0'); // бо місяці з 0
const day = String(now.getDate()).padStart(2, '0');

const hours = String(now.getHours()).padStart(2, '0');
const minutes = String(now.getMinutes()).padStart(2, '0');
const seconds = String(now.getSeconds()).padStart(2, '0');
const fullTime = `${year}-${month}-${day} ${hours}:${minutes}`;
    check.addEventListener("change", function () {
        if (check.checked) {
            li.style.color = "green";
            li.textContent += " - DONE";
    
            
            let li_in_but = document.createElement("li");
            li_in_but.textContent = fullTime + " " + li.textContent;
            lyst_done.append(li_in_but);
    
            
            li._doneRef = li_in_but;
    
            
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.5 }
            });
    
        } else {
            li.style.color = "red";
            li.textContent = li.textContent.replace(" - DONE", "");
    
            
            if (li._doneRef) {
                li._doneRef.remove();
                li._doneRef = null;
            }
        }
    });
    

    img.addEventListener("click", function () {
        div_in_ul.remove();
        mas_todo = mas_todo.filter(task => task !== text);
        localStorage.setItem("key", JSON.stringify(mas_todo));
    });
}

// ===== ДОДАТИ ЗАДАЧУ =====
function addTask() {
    if (input.value.trim().length === 0) {
        console.log("error");
        returnв;
    }
    const taskText = input.value.trim();
    mas_todo.push(taskText);
    localStorage.setItem("key", JSON.stringify(mas_todo));
    createTodo(taskText);
    input.value = "";
}

// ===== ДОДАТИ ENTER =====
function addTaskEnter(event) {
    if (event.key === "Enter") {
        addTask();
    }
}

// ===== ОБРОБНИКИ =====
but_todo_add.addEventListener("click", addTask);
input.addEventListener("keydown", addTaskEnter);

// ===== ВІДНОВЛЕННЯ ІЗ LOCALSTORAGE =====



fetch("motiv.json")
  .then(response => response.json())
  .then(data => { 
    let p = document.createElement("p");
    q.append(p)
    
    p.className = "motivation"
    p.style.marginTop = "20px"
    const random = data[Math.floor(Math.random() * data.length)];
    p.innerHTML = random.text
    
    setInterval(function(){
        const random = data[Math.floor(Math.random() * data.length)];
        p.innerHTML = random.text
    },10000)
    
  })

  document.body.style.background = "linear-gradient(135deg, #f5f7fa, #c3cfe2)";
let imgLight = document.createElement("img")

document.body.insertBefore(imgLight, document.body.firstChild);

imgLight.className = "Sun_moon"

imgLight.src = "icons/sun.png"

let click = 1;
imgLight.addEventListener("click",function(){
    
    
    click++;
    if(click % 2 === 0){
        imgLight.src = "icons/moon.png"
        document.body.style.background = "linear-gradient(135deg,rgb(19, 19, 19))";

    }
    else{
        imgLight.src = "icons/sun.png"
        document.body.style.background = "linear-gradient(135deg, #f5f7fa, #c3cfe2)";

    }
    localStorage.setItem("click",click)
    
    
    console.log(click)
})


document.addEventListener("DOMContentLoaded", function () {
    const get = localStorage.getItem("key");
    if (get) {
        mas_todo = JSON.parse(get);
        mas_todo.forEach(task => {
            createTodo(task);
        });
    }

    click = localStorage.getItem("click")
    console.log(click) 
    if(click % 2 === 0){
        imgLight.src = "icons/moon.png"
        document.body.style.background = "black";

    }
    else{
        imgLight.src = "icons/sun.png"
        document.body.style.background = "linear-gradient(135deg, #f5f7fa, #c3cfe2)";
    }
});



krest.addEventListener("click",function(){
    lyst_done.style.display = "none"
    q.style.filter = "none"
})

done_todo.addEventListener("click",function(){
    lyst_done.style.display = "block"
    q.style.filter = "blur(5px)"
    
})



