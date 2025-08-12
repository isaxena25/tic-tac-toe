let boxes = document.querySelectorAll(".box");
let resbtn = document.querySelector("#reset");
let turno = true;
let msg = document.querySelector(".msg");
let newg = document.querySelector("#new");
let nmsg = document.querySelector(".newmsg");
const win = [
  [0, 1, 2],
  [0, 4, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [3, 4, 5],
  [6, 7, 8],
  [2, 4, 6],
];
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turno) {
      box.innerText = "O";
      turno = false;
    } else {
      box.innerText = "X";
      turno = true;
    }
    box.disabled = true;
    checkwinner();
  });
});
const resetgame = () => {
  turno = true;
  enablebox();
  nmsg.classList.add("newmsg");
  msg.innerText = "";
};
const enablebox = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};
const disablebox = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};
const showwinner = (winnner) => {
  msg.innerText = `congratulations,winner is ${winnner}`;
  nmsg.classList.remove("newmsg");
  disablebox();
};

const checkwinner = () => {
  for (let pattern of win) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;
    if (pos1 != "" && pos2 != "" && pos3 != "") {
      if (pos1 == pos2 && pos2 == pos3) {
        console.log("winner is", pos1);
        showwinner(pos1);
      }
    }
  }
};
newg.addEventListener("click", resetgame);
resbtn.addEventListener("click", resetgame);
