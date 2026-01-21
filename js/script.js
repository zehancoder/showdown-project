// selection
const hideSideBar = document.querySelector("#hide-side-bar");
const leftSideBar = document.querySelector("#left-side-bar");
const rightSideBar = document.querySelector("#right-side-bar");
const mainContentParent = document.querySelector("#main-content-parent");
const resizeDiv = document.querySelector("#resize-div");
// selet options
const parentMoveOption = document.querySelector("#move-main-parent");

// hide side bar event
hideSideBar.addEventListener("click", () => {
  leftSideBar.classList.toggle("onLeftSideBar");
  rightSideBar.classList.toggle("onRightSideBar");
});

// add parent resizing functionality
let prevWidth = mainContentParent.style.width;
let prevHeight = mainContentParent.style.height;
const resizeFunc = () => {
  resizeDiv.addEventListener("mousedown", (e) => {
    e.preventDefault();
    window.addEventListener("mousemove", resize);
    window.addEventListener("mouseup", stopResize);
  });

  const resize = (e) => {
    e.preventDefault();

    prevWidth = e.clientX - mainContentParent.offsetLeft + 250 + "px";
    prevHeight = e.clientY - mainContentParent.offsetTop + 250 + "px";

    mainContentParent.style.width = prevWidth;
    mainContentParent.style.height = prevHeight;
    console.log(prevHeight, prevWidth);
  };

  const stopResize = () => {
    window.removeEventListener("mousemove", resize);
    window.removeEventListener("mouseup", stopResize);
  };
};

resizeFunc();

// track option select state
let selectedOption = "";

// add move main-content-parent functionaliy
// moveing state
let moveX = 0;
let moveY = 0;
let isDrag = false;
const moveParent = () => {
  parentMoveOption.addEventListener("click", () => {
    if (selectedOption === "") {
      selectedOption = "parentMove";
    } else {
      selectedOption = "";
    }
    if (selectedOption === "parentMove") {
      parentMoveOption.style.background = "#364153";
      mainContentParent.style.cursor = "grab";
      draggingFunc();
    } else {
      parentMoveOption.style.background = "transparent";
      mainContentParent.style.cursor = "auto";
    }
  });

  const draggingFunc = () => {
    const downEvent = (e) => {
      if (selectedOption === "parentMove") {
        isDrag = true;
      }
      if (isDrag === true) {
        moveX = e.clientX - mainContentParent.offsetLeft;
        moveY = e.clientY - mainContentParent.offsetTop;
      }
    };
    const moveEvent = (e) => {
      if (!isDrag) return;
      mainContentParent.style.left = e.clientX - moveX + "px";
      mainContentParent.style.top = e.clientY - moveY + "px";
    };
    mainContentParent.addEventListener("mousedown", downEvent);

    document.addEventListener("mousemove", moveEvent);

    document.addEventListener("mouseup", () => {
      isDrag = false;
    });
  };
};
moveParent();

// add functionality for create new element
const createNewElement = () => {
    
}