const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("list");
const totalEl = document.getElementById("total");
const message = document.getElementById("message");
const modeToggle = document.getElementById("modeToggle");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

//  DARK MODE 
modeToggle.onclick = ()=>{
  document.body.classList.toggle("dark");
};

//  ADD EXPENSE 
addBtn.addEventListener("click",()=>{

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);

  if(title === "" || amount <= 0){
    message.textContent = "Enter valid data!";
    return;
  }

  const expense = {title,amount};
  expenses.push(expense);

  saveData();
  render();

  titleInput.value="";
  amountInput.value="";
  message.textContent="";
});

//  SAVE LOCAL STORAGE 
function saveData(){
  localStorage.setItem("expenses",JSON.stringify(expenses));
}

//  RENDER UI 
function render(){

  list.innerHTML="";
  let total=0;

  expenses.forEach((exp,index)=>{

    total+=exp.amount;

    const li=document.createElement("li");

    li.innerHTML=`
      ${exp.title} - $${exp.amount}
      <button class="delete" onclick="deleteExpense(${index})">X</button>
    `;

    list.appendChild(li);
  });

  totalEl.textContent=total;
}

//  DELETE 
function deleteExpense(i){
  expenses.splice(i,1);
  saveData();
  render();
}

render();