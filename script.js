function updateTime() {
    const currentTime = new Date().toLocaleString();
    document.getElementById("timeElement").innerHTML = currentTime;
}

updateTime();
setInterval(updateTime, 1000);

// Make the window draggable
dragElement(document.getElementById("window"));

function dragElement(element) {

    let pos1 = 0,
        pos2 = 0,
        pos3 = 0,
        pos4 = 0;

    const header = document.getElementById(element.id + "header");

    if (header) {
        header.onmousedown = dragMouseDown;
    } else {
        element.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();

        pos3 = e.clientX;
        pos4 = e.clientY;

        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();

        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;

        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
// Center window when page loads
window.onload = function() {
    const windowElement = document.getElementById("window");

    windowElement.style.left =
        (window.innerWidth - windowElement.offsetWidth) / 2 + "px";

    windowElement.style.top =
        (window.innerHeight - windowElement.offsetHeight) / 2 + "px";
};
var welcomeScreen = document.querySelector("#window");
var welcomeScreenClose = document.querySelector("#welcomeclose");
var welcomeScreenOpen = document.querySelector("#welcomeopen");


function closeWindow() {
    welcomeScreen.style.display = "none";
    welcomeScreenOpen.style.display = "block";
}


function openWindow() {
    welcomeScreen.style.display = "block";
    welcomeScreenOpen.style.display = "none";
}


welcomeScreenClose.addEventListener("click", function() {
    closeWindow();
});


welcomeScreenOpen.addEventListener("click", function() {
    openWindow();
});