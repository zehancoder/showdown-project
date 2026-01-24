// side bar element select
const hideSideBar = document.querySelector("#hide-side-bar");
const leftSideBar = document.querySelector("#left-side-bar");
const rightSideBar = document.querySelector("#right-side-bar");

// hide side bar event
hideSideBar.addEventListener("click", () => {
  leftSideBar.classList.toggle("onLeftSideBar");
  rightSideBar.classList.toggle("onRightSideBar");
});

const canvas = document.querySelector("#canvas");
const showLayer = document.querySelector("#show-layers");

// define elements in array ans states
let isDragging = true;
let selectedId;
const elements = JSON.parse(localStorage.getItem("allElement")) || [];
const selectedItem = null;

// element create event
const createRectangle = document.querySelector("#create-rectangle");
const createTriangle = document.querySelector("#create-triangle");
const createText = document.querySelector("#create-text");
// create new element function
const createNewElement = (type, data) => {
  const elementStyle = {
    h: data?.h || 200,
    w: data?.w || 200,
    x: data?.x || 20,
    y: data?.y || 20,
    id: data?.id || Date.now(),
    text: data?.text || "",
    type,
    bg: data?.background || "blue",
  };

  if (type === "triangle") {
    elementStyle.w = 350;
    elementStyle.clipPath = "polygon(50% 0%, 0% 100%, 100% 100%)";
  }

  if (type === "text") {
    elementStyle.w = 200;
    elementStyle.h = 50;
    elementStyle.bg = "transparent";
    elementStyle.text = "Text";
  }

  elements.push(elementStyle);

  renderElement();
};

const renderElement = () => {
  canvas.innerHTML = "";
  showLayer.innerHTML = "";
  elements.forEach((ele) => {
    const div = document.createElement("div");
    // resize ele
    const resizeEle = document.createElement("span");
    // style resize ele
    resizeEle.style.cssText = `position: absolute; bottom: 3px; right: 2px; height: 5px; width: 5px; background: white; zIndex: 100; cursor: se-resize`;

    div.id = ele.id;
    div.style.height = ele.h + "px";
    div.style.position = "absolute";
    div.style.width = ele.w + "px";
    div.style.left = ele.x + "px";
    div.style.top = ele.y + "px";
    div.style.background = ele.bg;
    div.style.cursor = "move";
    if (ele.type === "triangle") {
      div.style.clipPath = ele.clipPath;
    }
    if (ele.type === "text") {
      div.style.border = "1px solid white";
      div.style.textAlign = "center";
      div.innerText = ele.text;
      div.style.color = "white";

      div.ondblclick = () => {
        div.contentEditable = true;
        div.focus();
        div.innerText = "";
        div.style.cursor = "text";
      };

      div.oninput = (e) => {
        ele.text = e.target.innerText;
        div.appendChild(resizeEle);        
      };
    }

    div.onmousedown = (e) => {
      if (!isDragging) return;
      selectedId = ele.id;
      e.preventDefault();
      dragging(e, ele.id);
    };

    resizeEle.onmousedown = (e) => {
      isDragging = false;
      e.preventDefault();
      startResize(e, ele.id, div);
    };

    div.appendChild(resizeEle);

    canvas.appendChild(div);
  });

  layer();
};

// add dragging functionality
const dragging = (e, eleId) => {
  let ele = elements.find((item) => item.id === eleId);
  if (!ele) return;
  let x = e.clientX,
    y = e.clientY;
  const move = (m) => {
    m.preventDefault();
    ele.x += m.clientX - x;
    ele.y += m.clientY - y;

    x = m.clientX;
    y = m.clientY;

    const div = document.getElementById(ele.id);
    if (div) {
      div.style.left = ele.x + "px";
      div.style.top = ele.y + "px";
    }
  };

  function up(z) {
    z.preventDefault();
    window.removeEventListener("mousemove", move);
    window.removeEventListener("mouseup", up);
  }
  window.addEventListener("mousemove", move);
  window.addEventListener("mouseup", up);

  layer();
};

/// add resize functionality
const startResize = (e, eleId, div) => {
  const ele = elements.find((i) => i.id === eleId);
  if (!ele) return;
  let x = e.clientX,
    y = e.clientY;
  const move = (z) => {
    const zx = z.clientX - x;
    const zy = z.clientY - y;

    ele.w = Math.max(20, ele.w + zx);
    ele.h = Math.max(20, ele.h + zy);

    x = z.clientX;
    y = z.clientY;

    renderElement();
  };

  function up() {
    window.removeEventListener("mousemove", move);
    window.removeEventListener("mouseup", up);
    isDragging = true;
  }
  window.addEventListener("mousemove", move);
  window.addEventListener("mouseup", up);
};

// render layers
const layer = () => {
  showLayer.innerHTML = "";
  elements.map((ele) => {
    const layerDiv = document.createElement("div");
    layerDiv.innerHTML = ele.type;
    layerDiv.style.textTransform = "capitalize";
    layerDiv.style.padding = "6px 10px";

    if (ele.id === selectedId) {
      layerDiv.style.background = "blue";
      layerDiv.style.color = "white";
    }

    showLayer.appendChild(layerDiv);
  });
};

// create element handle
createRectangle.addEventListener("click", () => createNewElement("rectangle"));
createTriangle.addEventListener("click", () => createNewElement("triangle"));
createText.addEventListener("click", () => createNewElement("text"));
