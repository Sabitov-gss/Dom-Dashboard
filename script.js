document.getElementById("change-text").addEventListener("click", ()=> {
    document.getElementById("dom1-text").innerText = "Текст озгортулду!"
})

const Input = document.getElementById("search-input");
const List = document.getElementById("search-list").getElementsByTagName("li");
Input.addEventListener("input", () => {
    const filter = Input.value.toLowerCase();
    Array.from(List).forEach(item => {
        item.style.display = item.textContent.toLowerCase().includes(filter)? '' : 'none';
    })
})

function saveText() {
      const text = document.getElementById("textInput").value;
      document.getElementById("output").textContent = text;
    }

    const img = document.getElementById("playerImage");
  const button = document.getElementById("changeImageBtn");

  button.addEventListener("click", () => {
    // Получаем текущий src
    let currentSrc = img.getAttribute("src");

    // Меняем изображение
    if(currentSrc === "src", "https://i.pinimg.com/474x/bf/23/e3/bf23e3ebd21932b7088e96cc986abec4.jpg") {
      img.setAttribute("src", "https://i.pinimg.com/474x/74/ab/f7/74abf78cac7a88ee0c7312c188d9617b.jpg");
    } else {
      img.setAttribute("src", "https://i.pinimg.com/474x/bf/23/e3/bf23e3ebd21932b7088e96cc986abec4.jpg");
    }
  });


  
  let container = document.getElementById("container");
  let addBtn = document.getElementById("addBtn");
  let textInput = document.getElementById("textInput");

  addBtn.addEventListener("click", function() {
    let text = textInput.value;          
    if (!text) return;                   

    let newElement = document.createElement("p"); 
    newElement.textContent = text;               
    container.prepend(newElement);               

    textInput.value = "";                         
  });



  const input = document.getElementById("input");
  const but = document.getElementById("addBtn");
  const list = document.getElementById("list");

  but.addEventListener("click", function () {
    const text = input.value.trim();

    if (text === "") return;

    const li = document.createElement("li"); 
    li.textContent = text; 

    list.prepend(li); 

    input.value = ""; 
  });


  const num1 = document.getElementById("num1");
  const num2 = document.getElementById("num2");
  const butto = document.getElementById("calcBtn");
  const result = document.getElementById("result");

  butto.addEventListener("click", function () {
    const value1 = Number(num1.value);
    const value2 = Number(num2.value);

    const sum = value1 + value2;

    result.textContent = sum;
  });
