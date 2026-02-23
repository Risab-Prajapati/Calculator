let input = document.querySelector("#input");
let buttons = document.querySelectorAll("button");

let string = "";

function del() {
  string = string.slice(0, -1);
  input.value = string;
}
buttons.forEach(function (button) {
  button.addEventListener("click", function (e) {
    if (e.target.innerText === "=") {
      try {
        // string = eval(string); The string type is a number
        string = eval(string).toString();
        console.log(typeof string);

        input.value = string;
      } catch {
        input.value = "ERROR";
      }
    } else if (e.target.innerText === "AC") {
      string = "";
      input.value = string;
    } else if (e.target.innerText === "DEL") {
      del();
    } else {
      string += e.target.innerText;
      input.value = string;
    }
  });
});
