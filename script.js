const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

const inputColor = document.querySelector(".input-color");
const tools = document.querySelectorAll(".button-tool");
const sizeButtons = document.querySelectorAll(".button-size");
const buttonClear = document.querySelector(".button-clear");

let brushSize = 30;

let isPainting = false;

let activeTool = "brush";

inputColor.addEventListener("change", ({ target }) => {
  ctx.fillStyle = target.value;
});

canvas.addEventListener("pointerdown", (e) => {
  isPainting = true;

  if (activeTool === "brush") {
    draw(e.clientX, e.clientY);
  }

  if (activeTool === "rubber") {
    erase(e.clientX, e.clientY);
  }
});

canvas.addEventListener("pointermove", (e) => {
  if (!isPainting) return;

  if (activeTool === "brush") {
    draw(e.clientX, e.clientY);
  }

  if (activeTool === "rubber") {
    erase(e.clientX, e.clientY);
  }
});

canvas.addEventListener("pointerup", () => {
  isPainting = false;
});

canvas.addEventListener("pointerleave", () => {
  isPainting = false;
});

const draw = (x, y) => {
  ctx.globalCompositeOperation = "source-over";

  ctx.beginPath();

  ctx.arc(
    x - canvas.offsetLeft,
    y - canvas.offsetTop,
    brushSize / 2,
    0,
    2 * Math.PI
  );
  ctx.fill();
};

const erase = (x, y) => {
  ctx.globalCompositeOperation = "destination-out";

  ctx.beginPath();

  ctx.arc(
    x - canvas.offsetLeft,
    y - canvas.offsetTop,
    brushSize / 2,
    0,
    2 * Math.PI
  );
  ctx.fill();
};

const selectTool = ({ target }) => {
  const selectTool = target.closest("button");
  const action = selectTool.getAttribute("data-action");

  if (action) {
    tools.forEach((tool) => tool.classList.remove("active"));
    selectTool.classList.add("active");
    activeTool = action;
  }
};

const selectSize = ({ target }) => {
  const selectTool = target.closest("button");
  const size = selectTool.getAttribute("data-size");

  sizeButtons.forEach((tool) => tool.classList.remove("active"));
  selectTool.classList.add("active");
  brushSize = size;
};

tools.forEach((tool) => {
  tool.addEventListener("click", selectTool);
});

sizeButtons.forEach((button) => {
  button.addEventListener("click", selectSize);
});

buttonClear.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
