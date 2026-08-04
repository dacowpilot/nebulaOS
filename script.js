let biggestIndex = 1;
let selectedIcon = null;
let terminal;
let game;
// ======================
// Galaxy Notes Data
// ======================

let galaxyNotes = [

    {
        title:"Welcome",
        date:"07/24/2026",
        content:`
            <h2>Welcome to Galaxy Notes</h2>

            <p contenteditable="true">
            This is your personal note space inside NebulaOS.
            <br><br>
            Edit this text and write your ideas!
            </p>
        `
    },


    {
        title:"Reminders",
        date:"07/24/2026",
        content:`
            <h2>Reminders</h2>

            <ul contenteditable="true">
                <li>Add projects</li>
                <li>Update NebulaOS</li>
                <li>Learn more JavaScript</li>
            </ul>
        `
    },


    {
        title:"Ideas",
        date:"07/24/2026",
        content:`
            <h2>Ideas</h2>

            <p contenteditable="true">
            Write your ideas here...
            </p>
        `
    }

];




// ======================
// Clock
// ======================

function updateTime(){

    document.querySelector("#timeElement").innerHTML =
    new Date().toLocaleString();

}


updateTime();

setInterval(updateTime,1000);




// ======================
// Load Settings
// ======================

function loadSettings(){

    let wallpaper =
    localStorage.getItem("wallpaper");


    let accent =
    localStorage.getItem("accent");



    if(wallpaper){

        document.body.style.backgroundImage =
        `url(${wallpaper})`;

    }



    if(accent){

        document.documentElement.style
        .setProperty("--accent",accent);

    }

}




// ======================
// Start OS
// ======================

window.addEventListener("DOMContentLoaded",()=>{


    loadSettings();


    let welcome =
    document.querySelector("#window");


    let notes =
    document.querySelector("#notes");


    let settings =
    document.querySelector("#settings");

    let browser = 
    document.querySelector("#browser");

    let terminal = 
    document.querySelector("#terminal");

    game = 
    document.querySelector("#game");


    initializeWindow("window");

    initializeWindow("notes");

    initializeWindow("settings");

    initializeWindow("browser");

    initializeWindow("terminal");

    initializeWindow("game");


    centerWindow(welcome);

    centerWindow(notes);

    centerWindow(settings);

    centerWindow(browser);

    centerWindow(terminal);

    centerWindow(game);

    requestAnimationFrame(() => {

    centerWindow(welcome);
    centerWindow(notes);
    centerWindow(settings);
    centerWindow(browser);
    centerWindow(terminal);
    centerWindow(game);
});

    createGalaxyMenu();

    showGalaxyNote(0);

// ======================
// Window Control Buttons
// ======================

setupWindowControls(
    welcome,
    "#welcomeminimize",
    "#welcomemaximize",
    "#welcomeclose",
    "#welcomeopen"
);

setupWindowControls(
    notes,
    "#notesminimize",
    "#notesmaximize",
    "#notesclose"
);

setupWindowControls(
    settings,
    "#settingsminimize",
    "#settingsmaximize",
    "#settingsclose"
);

setupWindowControls(
    browser,
    "#browserminimize",
    "#browsermaximize",
    "#browserclose"
);

setupWindowControls(
    game,
    "#gameminimize",
    "#gamemaximize",
    "#gameclose"
);

    // ======================
    // Welcome Window
    // ======================


    document.querySelector("#welcomeopen").onclick=()=>{

        openWindow(welcome);

    };



    // ======================
    // Notes Window
    // ======================


    document.querySelector("#notesopen")
    .onclick=()=>{

        openWindow(notes);

    };



    // ======================
    // Settings Window
    // ======================


    document.querySelector("#settingsopen")
    .onclick=()=>{

        openWindow(settings);

    };

    // nebula browser window

document.querySelector("#browseropen").onclick = ()=>{

    openWindow(browser);

};

const gameOpenButton =
    document.querySelector("#gameopen");

if(gameOpenButton){

    gameOpenButton.onclick = () => {

        openWindow(game);

        setTimeout(resizeGameCanvas, 50);

    };

}

terminal = document.querySelector("#terminal");
setupWindowControls(
    terminal,
    "#terminalminimize",
    "#terminalmaximize",
    "#terminalclose"
);

document.querySelector("#terminalopen").onclick = () => {

    openWindow(terminal);

};

document.querySelector("#goButton").onclick = goToSite;
        // ======================
    // Icon Selection
    // ======================

    document.querySelectorAll(".icon")
    .forEach(icon=>{


        icon.addEventListener("click",()=>{


            if(selectedIcon){

                selectedIcon.classList.remove("selected");

            }


            icon.classList.add("selected");


            selectedIcon = icon;



        });


    });





    // ======================
    // Wallpaper Settings
    // ======================


    document.querySelector("#wallpaper1")
    .onclick=()=>{


        let img =
        "https://wallpaperaccess.com/full/234994.jpg";


        document.body.style.backgroundImage =
        `url(${img})`;


        localStorage.setItem("wallpaper",img);


    };





    document.querySelector("#wallpaper2")
    .onclick=()=>{


        let img =
        "https://wallpapers.com/images/hd/4k-universe-blue-galaxy-mmrwwhw8cy5lzxty.jpg";


        document.body.style.backgroundImage =
        `url(${img})`;


        localStorage.setItem("wallpaper",img);


    };


    // ======================
    // Accent Colors
    // ======================


    function changeAccent(color){


        document.documentElement
        .style.setProperty("--accent",color);


        localStorage.setItem("accent",color);


    }





    document.querySelector("#blue")
    .onclick=()=>{

        changeAccent("#4da6ff");

    };



    document.querySelector("#purple")
    .onclick=()=>{

        changeAccent("#9b59ff");

    };



    document.querySelector("#green")
    .onclick=()=>{

        changeAccent("#35d05b");

    };






    // ======================
    // Reset Settings
    // ======================


    document.querySelector("#resetSettings")
    .onclick=()=>{


        localStorage.clear();


        location.reload();


    };



});






// ======================
// Center Windows
// ======================


function centerWindow(element){

    const topbar = 55;

    const width = element.offsetWidth;
    const height = element.offsetHeight;

    element.style.left =
        (window.innerWidth - width) / 2 + "px";

    element.style.top =
        topbar +
        ((window.innerHeight - topbar - height) / 2) +
        "px";

}






// ======================
// Notes Menu
// ======================


function createGalaxyMenu(){


    let nav =
    document.querySelector("#noteNav");


    nav.innerHTML="";



    galaxyNotes.forEach((note,index)=>{


        let card =
        document.createElement("div");



        card.className="note-card";



        card.innerHTML=
        `
        <b>${note.title}</b>
        <br>
        <small>${note.date}</small>
        `;




        card.onclick=()=>{


            showGalaxyNote(index);


        };



        nav.appendChild(card);



    });



}





function showGalaxyNote(index){


    let note =
    galaxyNotes[index];



    document.querySelector("#noteContent")
    .innerHTML =
    note.content;




    document.querySelector("#notesTitle")
    .innerHTML =
    "Galaxy Notes - " + note.title;



}
// ======================
// Window System
// ======================


function initializeWindow(id){

    let element =
        document.querySelector("#" + id);

    if(!element){
        return;
    }

    addWindowTapHandling(element);

    dragElement(element);

    let header =
        element.querySelector(".window-header");

    if(header){

        header.addEventListener("dblclick", event => {

            if(event.target.closest(".window-button")){
                return;
            }

            maximizeWindow(element);

        });

    }

}





function addWindowTapHandling(element){


    element.addEventListener("mousedown",()=>{


        handleWindowTap(element);


    });


}








function handleWindowTap(element){


    biggestIndex++;


    element.style.zIndex =
    biggestIndex;



    document.querySelector("#top")
    .style.zIndex =
    biggestIndex + 1;



}









function openWindow(element){

    if(!element){
        return;
    }

    element.dataset.minimized = "false";

    const flexWindows = [
        "browser",
        "terminal",
        "game"
    ];

    if(flexWindows.includes(element.id)){

        element.style.display = "flex";

    }else{

        element.style.display = "block";

    }

    handleWindowTap(element);

    if(element.id === "terminal"){

        const prompt =
            document.querySelector("#terminalPrompt");

        if(prompt){
            prompt.focus();
        }

    }

    if(element.id === "game"){

        setTimeout(resizeGameCanvas, 50);

    }

}








function closeWindow(element){


    element.style.display="none";


}

function maximizeWindow(element){

    const topbarHeight = 55;

    if(element.dataset.maximized === "true"){

        element.style.left =
            element.dataset.previousLeft || "100px";

        element.style.top =
            element.dataset.previousTop || "100px";

        element.style.width =
            element.dataset.previousWidth || "500px";

        element.style.height =
            element.dataset.previousHeight || "300px";

        element.style.borderRadius = "20px";

        element.style.resize = "both";

        element.dataset.maximized = "false";

        return;

    }


    const rectangle =
        element.getBoundingClientRect();


    element.dataset.previousLeft =
        rectangle.left + "px";

    element.dataset.previousTop =
        rectangle.top + "px";

    element.dataset.previousWidth =
        rectangle.width + "px";

    element.dataset.previousHeight =
        rectangle.height + "px";


    element.style.left = "0px";

    element.style.top =
        topbarHeight + "px";

    element.style.width = "100vw";

    element.style.height =
        `calc(100vh - ${topbarHeight}px)`;

    element.style.borderRadius = "0";

    element.style.resize = "none";

    element.dataset.maximized = "true";

    handleWindowTap(element);

}

function setupWindowControls(
    windowElement,
    minimizeSelector,
    maximizeSelector,
    closeSelector,
    reopenSelector = null
){

    const minimizeButton =
        document.querySelector(minimizeSelector);

    const maximizeButton =
        document.querySelector(maximizeSelector);

    const closeButton =
        document.querySelector(closeSelector);


    const buttons = [
        minimizeButton,
        maximizeButton,
        closeButton
    ];


    buttons.forEach(button => {

        if(!button){
            return;
        }

        button.addEventListener("mousedown", event => {

            event.preventDefault();
            event.stopPropagation();

        });

    });


    if(minimizeButton){

        minimizeButton.addEventListener("click", event => {

            event.preventDefault();
            event.stopPropagation();

            minimizeWindow(windowElement);

            if(reopenSelector){

                const reopenButton =
                    document.querySelector(reopenSelector);

                if(reopenButton){
                    reopenButton.style.display = "block";
                }

            }

        });

    }


    if(maximizeButton){

        maximizeButton.addEventListener("click", event => {

            event.preventDefault();
            event.stopPropagation();

            maximizeWindow(windowElement);

        });

    }


    if(closeButton){

        closeButton.addEventListener("click", event => {

            event.preventDefault();
            event.stopPropagation();

            closeWindow(windowElement);

            if(reopenSelector){

                const reopenButton =
                    document.querySelector(reopenSelector);

                if(reopenButton){
                    reopenButton.style.display = "block";
                }

            }

        });

    }

}

function minimizeWindow(element){

    element.style.display = "none";

    element.dataset.minimized = "true";

}


// ======================
// Drag System
// ======================


function dragElement(element){

    const header =
        element.querySelector(".window-header");

    if(!header){
        return;
    }


    let previousX = 0;
    let previousY = 0;


    header.addEventListener("mousedown", dragMouseDown);


    function dragMouseDown(event){

        if(element.dataset.maximized === "true"){
            return;
        }

        if(event.target.closest(".window-button")){
            return;
        }

        event.preventDefault();

        previousX = event.clientX;
        previousY = event.clientY;

        handleWindowTap(element);

        document.addEventListener("mousemove", elementDrag);
        document.addEventListener("mouseup", stopDragging);

    }


    function elementDrag(event){

        event.preventDefault();

        const movementX =
            previousX - event.clientX;

        const movementY =
            previousY - event.clientY;

        previousX = event.clientX;
        previousY = event.clientY;


        let newLeft =
            element.offsetLeft - movementX;

        let newTop =
            element.offsetTop - movementY;


        const minimumTop = 55;

        const maximumLeft =
            window.innerWidth - element.offsetWidth;

        const maximumTop =
            window.innerHeight - 40;


        newLeft = Math.max(
            0,
            Math.min(newLeft, maximumLeft)
        );

        newTop = Math.max(
            minimumTop,
            Math.min(newTop, maximumTop)
        );


        element.style.left =
            newLeft + "px";

        element.style.top =
            newTop + "px";

    }


    function stopDragging(){

        document.removeEventListener(
            "mousemove",
            elementDrag
        );

        document.removeEventListener(
            "mouseup",
            stopDragging
        );

    }

}
// ======================
// Extra Safety Checks
// ======================
//
// Prevent errors if an element is missing
// ======================


function safeClick(id, callback){


    let element =
    document.querySelector(id);



    if(element){

        element.onclick = callback;

    }


}






// ======================
// Keep windows centered after resize
// ======================


window.addEventListener("resize",()=>{


    let windows =
    document.querySelectorAll(".window");



    windows.forEach(win=>{


        if(win.style.display !== "none"){


            // keep inside screen


            if(parseInt(win.style.left) < 0){

                win.style.left="20px";

            }


            if(parseInt(win.style.top) < 55){

                win.style.top="70px";

            }


        }


    });


});

function goToSite() {

    let url = document.getElementById("urlInput").value;

    if (!url.startsWith("https://")) {
        url = "https://" + url;
    }

    document.getElementById("browserFrame").src = url;

}

// ======================
// Nebula Terminal System
// ======================

let terminalHistory = [];
let terminalHistoryIndex = -1;


function terminalCommand(event){

    if(event.key !== "Enter"){
        return;
    }


    const prompt =
    document.querySelector("#terminalPrompt");


    let command =
    prompt.textContent.trim();


    if(command === ""){
        return;
    }


    command = command.toLowerCase();


    terminalHistory.push(command);
    terminalHistoryIndex = terminalHistory.length;


    const output =
    document.querySelector("#terminalOutput");



    switch(command){


        case "help":

            output.innerHTML += `

<div>
Available commands:

<br><br>

help - show commands
<br>
about - about NebulaOS
<br>
version - version info
<br>
creator - creator info
<br>
date - current date
<br>
time - current time
<br>
clear - clear terminal
<br>
sysinfo - system information
<br>
notes - open Galaxy Notes
<br>
browser - open Nebula Browser
<br>
settings - open settings

</div>

`;

        break;



        case "about":

            output.innerHTML += `

NebulaOS

A futuristic web operating system built with HTML, CSS and JavaScript.

`;

        break;



        case "version":

            output.innerHTML += `

NebulaOS Version 2.0

`;

        break;



        case "creator":

            output.innerHTML += `

Created by WarTycoon Plane

`;

        break;



        case "date":

            output.innerHTML += `

${new Date().toLocaleDateString()}

`;

        break;



        case "time":

            output.innerHTML += `

${new Date().toLocaleTimeString()}

`;

        break;



        case "sysinfo":

            output.innerHTML += `

System Information

<br><br>

Platform:
${navigator.platform}

<br>

Browser:
${navigator.userAgent}

<br>

Resolution:
${window.innerWidth} x ${window.innerHeight}

<br>

Language:
${navigator.language}

`;

        break;



        case "notes":

            openWindow(
                document.querySelector("#notes")
            );

            output.innerHTML += `

Opening Galaxy Notes...

`;

        break;



        case "browser":

            openWindow(
                document.querySelector("#browser")
            );

            output.innerHTML += `

Opening Nebula Browser...

`;

        break;



        case "settings":

            openWindow(
                document.querySelector("#settings")
            );

            output.innerHTML += `

Opening Settings...

`;

        break;



        case "clear":

            output.innerHTML =
            "Welcome to Nebula Terminal v1.0";

        break;



        default:

            output.innerHTML += `

Command not found:
${command}

<br>

Type "help" for commands.

`;

    }



    // New prompt

    output.innerHTML += `

<div class="terminal-line">

<span class="terminal-user">
user@nebula:~$
</span>

<span id="newPrompt"></span>

</div>

`;



    output.scrollTop =
    output.scrollHeight;



    prompt.textContent = "";

    prompt.focus();

}



// ======================
// Terminal Arrow History
// ======================


document.addEventListener("keydown", function(event){


    const prompt =
    document.querySelector("#terminalPrompt");


    if(document.activeElement !== prompt){
        return;
    }



    if(event.key === "ArrowUp"){


        if(terminalHistory.length === 0){
            return;
        }


        terminalHistoryIndex =
        Math.max(
            0,
            terminalHistoryIndex - 1
        );


        prompt.textContent =
        terminalHistory[
            terminalHistoryIndex
        ];


        event.preventDefault();


    }



    if(event.key === "ArrowDown"){


        terminalHistoryIndex++;


        if(
            terminalHistoryIndex >= terminalHistory.length
        ){

            terminalHistoryIndex =
            terminalHistory.length;

            prompt.textContent = "";

            return;

        }


        prompt.textContent =
        terminalHistory[
            terminalHistoryIndex
        ];


        event.preventDefault();


    }


});

// ==================================
// Boot Animation
// ==================================

function startBootAnimation(){

    const bootScreen =
        document.querySelector("#bootScreen");

    const bootProgress =
        document.querySelector("#bootProgress");

    const bootPercent =
        document.querySelector("#bootPercent");

    const bootMessage =
        document.querySelector("#bootMessage");


    if(
        !bootScreen ||
        !bootProgress ||
        !bootPercent ||
        !bootMessage
    ){
        return;
    }


    const bootSteps = [

        {
            percent:10,
            message:"Initializing Nebula kernel..."
        },

        {
            percent:25,
            message:"Checking system memory..."
        },

        {
            percent:42,
            message:"Mounting galaxy storage..."
        },

        {
            percent:58,
            message:"Loading interface modules..."
        },

        {
            percent:75,
            message:"Starting Nebula services..."
        },

        {
            percent:90,
            message:"Preparing desktop..."
        },

        {
            percent:100,
            message:"Welcome to NebulaOS."
        }

    ];


    let bootIndex = 0;


    function runBootStep(){

        const step =
            bootSteps[bootIndex];


        bootProgress.style.width =
            step.percent + "%";


        bootPercent.textContent =
            step.percent + "%";


        bootMessage.textContent =
            step.message;


        bootIndex++;


        if(bootIndex < bootSteps.length){

            setTimeout(runBootStep, 420);

        }else{

            setTimeout(() => {

                bootScreen.classList.add(
                    "boot-finished"
                );

            },700);

        }

    }


    setTimeout(runBootStep,300);

}


// Start boot after HTML loads

window.addEventListener(
    "DOMContentLoaded",
    startBootAnimation
);



// ==================================
// App Search
// ==================================

const searchableApps = [

    {
        name:"NebulaOS Welcome",
        keywords:"home welcome nebula",
        windowId:"window"
    },

    {
        name:"Galaxy Notes",
        keywords:"notes writing document",
        windowId:"notes"
    },

    {
        name:"Galaxy Settings",
        keywords:"settings wallpaper colors appearance",
        windowId:"settings"
    },

    {
        name:"Nebula Browser",
        keywords:"browser web internet",
        windowId:"browser"
    },

    {
        name:"Nebula Terminal",
        keywords:"terminal command console",
        windowId:"terminal"
    },

    {
        name:"Galaxy Defender",
        keywords:"game spaceship defender arcade",
        windowId:"game"
    }

];


function initializeAppSearch(){

    const searchInput =
        document.querySelector("#appSearch");

    const searchResults =
        document.querySelector("#searchResults");


    if(!searchInput || !searchResults){
        return;
    }


    let currentResults = [];
    let selectedResultIndex = -1;


    function openSearchApp(app){

        const appWindow =
            document.querySelector(
                "#" + app.windowId
            );


        if(appWindow){

            openWindow(appWindow);

        }


        searchInput.value = "";
        searchResults.innerHTML = "";
        searchResults.style.display = "none";

    }


    function renderSearchResults(){

        const searchValue =
            searchInput.value
            .trim()
            .toLowerCase();


        selectedResultIndex = -1;


        if(searchValue === ""){

            searchResults.innerHTML = "";
            searchResults.style.display = "none";

            return;

        }


        currentResults =
            searchableApps.filter(app => {

                const searchableText =
                    `${app.name} ${app.keywords}`
                    .toLowerCase();


                return searchableText.includes(
                    searchValue
                );

            });


        searchResults.innerHTML = "";


        if(currentResults.length === 0){

            searchResults.innerHTML =
            `<div class="search-empty">
                No apps found
            </div>`;

            searchResults.style.display =
                "block";

            return;

        }


        currentResults.forEach(app => {

            const result =
                document.createElement("div");


            result.className =
                "search-result";


            result.textContent =
                app.name;


            result.onclick = () => {

                openSearchApp(app);

            };


            searchResults.appendChild(
                result
            );

        });


        searchResults.style.display =
            "block";

    }


    searchInput.addEventListener(
        "input",
        renderSearchResults
    );


    searchInput.addEventListener(
        "keydown",
        event => {

            const resultElements =
                searchResults.querySelectorAll(
                    ".search-result"
                );


            if(event.key === "ArrowDown"){

                event.preventDefault();


                selectedResultIndex =
                    Math.min(
                        selectedResultIndex + 1,
                        resultElements.length - 1
                    );

            }


            if(event.key === "ArrowUp"){

                event.preventDefault();


                selectedResultIndex =
                    Math.max(
                        selectedResultIndex - 1,
                        0
                    );

            }


            resultElements.forEach(
                (element,index) => {

                    element.classList.toggle(
                        "search-selected",
                        index === selectedResultIndex
                    );

                }
            );


            if(event.key === "Enter"){

                event.preventDefault();


                if(
                    selectedResultIndex >= 0 &&
                    currentResults[
                        selectedResultIndex
                    ]
                ){

                    openSearchApp(
                        currentResults[
                            selectedResultIndex
                        ]
                    );

                }else if(currentResults[0]){

                    openSearchApp(
                        currentResults[0]
                    );

                }

            }


            if(event.key === "Escape"){

                searchInput.value = "";

                searchResults.innerHTML = "";

                searchResults.style.display =
                    "none";

                searchInput.blur();

            }

        }
    );


    document.addEventListener(
        "mousedown",
        event => {

            if(
                !event.target.closest(
                    ".search-container"
                )
            ){

                searchResults.style.display =
                    "none";

            }

        }
    );

}


window.addEventListener(
    "DOMContentLoaded",
    initializeAppSearch
);



// ==================================
// Galaxy Defender
// ==================================

const gameCanvas =
    document.querySelector("#gameCanvas");

const gameContext =
    gameCanvas
        ? gameCanvas.getContext("2d")
        : null;


let gameRunning = false;
let gameAnimationFrame = null;

let gameScore = 0;
let gameLives = 3;

let lastEnemySpawn = 0;
let lastShotTime = 0;

let gameKeys = {};

let gameStars = [];
let gameBullets = [];
let gameEnemies = [];
let gameParticles = [];


const gamePlayer = {

    x:350,
    y:410,

    width:38,
    height:44,

    speed:310

};


function resizeGameCanvas(){

    if(!gameCanvas){
        return;
    }


    const wrapper =
        gameCanvas.parentElement;


    const rectangle =
        wrapper.getBoundingClientRect();


    gameCanvas.width =
        Math.max(300,rectangle.width);


    gameCanvas.height =
        Math.max(240,rectangle.height);


    gamePlayer.y =
        gameCanvas.height -
        gamePlayer.height -
        20;


    if(
        gamePlayer.x >
        gameCanvas.width -
        gamePlayer.width
    ){

        gamePlayer.x =
            gameCanvas.width -
            gamePlayer.width;

    }

}


function initializeGameStars(){

    gameStars = [];


    for(let i = 0; i < 100; i++){

        gameStars.push({

            x:
                Math.random() *
                gameCanvas.width,

            y:
                Math.random() *
                gameCanvas.height,

            size:
                Math.random() * 2 + .5,

            speed:
                Math.random() * 45 + 15

        });

    }

}


function startGalaxyDefender(){

    if(!gameCanvas || !gameContext){
        return;
    }


    resizeGameCanvas();


    gameRunning = true;

    gameScore = 0;
    gameLives = 3;

    gameBullets = [];
    gameEnemies = [];
    gameParticles = [];

    lastEnemySpawn = 0;
    lastShotTime = 0;


    gamePlayer.x =
        gameCanvas.width / 2 -
        gamePlayer.width / 2;


    gamePlayer.y =
        gameCanvas.height -
        gamePlayer.height -
        20;


    initializeGameStars();

    updateGameInterface();


    document.querySelector("#gameOverlay")
    .classList.add("hidden");


    cancelAnimationFrame(
        gameAnimationFrame
    );


    let previousTime =
        performance.now();


    function gameLoop(currentTime){

        if(!gameRunning){
            return;
        }


        const deltaTime =
            Math.min(
                .04,
                (currentTime - previousTime) /
                1000
            );


        previousTime = currentTime;


        updateGalaxyDefender(
            deltaTime,
            currentTime
        );


        drawGalaxyDefender();


        gameAnimationFrame =
            requestAnimationFrame(
                gameLoop
            );

    }


    gameAnimationFrame =
        requestAnimationFrame(
            gameLoop
        );

}


function endGalaxyDefender(){

    gameRunning = false;


    cancelAnimationFrame(
        gameAnimationFrame
    );


    const oldHighScore =
        Number(
            localStorage.getItem(
                "galaxyDefenderHighScore"
            )
        ) || 0;


    if(gameScore > oldHighScore){

        localStorage.setItem(
            "galaxyDefenderHighScore",
            gameScore
        );

    }


    updateGameInterface();


    const overlay =
        document.querySelector("#gameOverlay");


    overlay.classList.remove("hidden");


    overlay.innerHTML = `

        <h2>Game Over</h2>

        <p>
            Final Score: ${gameScore}
        </p>

        <p>
            Press Launch to defend again.
        </p>

        <button
            id="overlayRestartButton">
            Launch
        </button>

    `;


    document.querySelector(
        "#overlayRestartButton"
    ).onclick =
        startGalaxyDefender;

}


function updateGameInterface(){

    const scoreElement =
        document.querySelector("#gameScore");

    const livesElement =
        document.querySelector("#gameLives");

    const highScoreElement =
        document.querySelector(
            "#gameHighScore"
        );


    const storedHighScore =
        Number(
            localStorage.getItem(
                "galaxyDefenderHighScore"
            )
        ) || 0;


    if(scoreElement){

        scoreElement.textContent =
            gameScore;

    }


    if(livesElement){

        livesElement.textContent =
            gameLives;

    }


    if(highScoreElement){

        highScoreElement.textContent =
            Math.max(
                storedHighScore,
                gameScore
            );

    }

}


function shootGameBullet(){

    const currentTime =
        performance.now();


    if(
        currentTime -
        lastShotTime <
        220
    ){
        return;
    }


    lastShotTime =
        currentTime;


    gameBullets.push({

        x:
            gamePlayer.x +
            gamePlayer.width / 2 -
            2,

        y:
            gamePlayer.y,

        width:4,
        height:15,

        speed:520

    });

}


function spawnGameEnemy(){

    const size =
        Math.random() * 22 + 26;


    gameEnemies.push({

        x:
            Math.random() *
            Math.max(
                1,
                gameCanvas.width - size
            ),

        y:-size,

        width:size,
        height:size,

        speed:
            Math.random() * 85 +
            95 +
            gameScore * .2,

        rotation:
            Math.random() *
            Math.PI * 2,

        rotationSpeed:
            (Math.random() - .5) * 3

    });

}


function createGameExplosion(x,y){

    for(let i = 0; i < 12; i++){

        gameParticles.push({

            x:x,
            y:y,

            velocityX:
                (Math.random() - .5) *
                220,

            velocityY:
                (Math.random() - .5) *
                220,

            life:1,

            size:
                Math.random() * 4 + 2

        });

    }

}


function rectanglesCollide(a,b){

    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );

}


function updateGalaxyDefender(
    deltaTime,
    currentTime
){

    gameStars.forEach(star => {

        star.y +=
            star.speed * deltaTime;


        if(star.y > gameCanvas.height){

            star.y = 0;
            star.x =
                Math.random() *
                gameCanvas.width;

        }

    });


    if(
        gameKeys["ArrowLeft"] ||
        gameKeys["a"]
    ){

        gamePlayer.x -=
            gamePlayer.speed *
            deltaTime;

    }


    if(
        gameKeys["ArrowRight"] ||
        gameKeys["d"]
    ){

        gamePlayer.x +=
            gamePlayer.speed *
            deltaTime;

    }


    gamePlayer.x =
        Math.max(
            0,
            Math.min(
                gamePlayer.x,
                gameCanvas.width -
                gamePlayer.width
            )
        );


    if(gameKeys[" "]){

        shootGameBullet();

    }


    const spawnDelay =
        Math.max(
            300,
            900 - gameScore * 2
        );


    if(
        currentTime -
        lastEnemySpawn >
        spawnDelay
    ){

        spawnGameEnemy();

        lastEnemySpawn =
            currentTime;

    }


    gameBullets.forEach(bullet => {

        bullet.y -=
            bullet.speed *
            deltaTime;

    });


    gameBullets =
        gameBullets.filter(
            bullet =>
                bullet.y +
                bullet.height >
                0
        );


    gameEnemies.forEach(enemy => {

        enemy.y +=
            enemy.speed *
            deltaTime;


        enemy.rotation +=
            enemy.rotationSpeed *
            deltaTime;

    });


    for(
        let enemyIndex =
            gameEnemies.length - 1;

        enemyIndex >= 0;

        enemyIndex--
    ){

        const enemy =
            gameEnemies[enemyIndex];


        let enemyDestroyed = false;


        for(
            let bulletIndex =
                gameBullets.length - 1;

            bulletIndex >= 0;

            bulletIndex--
        ){

            const bullet =
                gameBullets[bulletIndex];


            if(
                rectanglesCollide(
                    enemy,
                    bullet
                )
            ){

                createGameExplosion(

                    enemy.x +
                    enemy.width / 2,

                    enemy.y +
                    enemy.height / 2

                );


                gameEnemies.splice(
                    enemyIndex,
                    1
                );


                gameBullets.splice(
                    bulletIndex,
                    1
                );


                gameScore += 10;

                updateGameInterface();

                enemyDestroyed = true;

                break;

            }

        }


        if(enemyDestroyed){
            continue;
        }


        if(
            rectanglesCollide(
                enemy,
                gamePlayer
            )
        ){

            createGameExplosion(

                enemy.x +
                enemy.width / 2,

                enemy.y +
                enemy.height / 2

            );


            gameEnemies.splice(
                enemyIndex,
                1
            );


            gameLives--;

            updateGameInterface();


            if(gameLives <= 0){

                endGalaxyDefender();

                return;

            }


            continue;

        }


        if(enemy.y > gameCanvas.height){

            gameEnemies.splice(
                enemyIndex,
                1
            );


            gameLives--;

            updateGameInterface();


            if(gameLives <= 0){

                endGalaxyDefender();

                return;

            }

        }

    }


    gameParticles.forEach(particle => {

        particle.x +=
            particle.velocityX *
            deltaTime;


        particle.y +=
            particle.velocityY *
            deltaTime;


        particle.life -=
            deltaTime * 2;

    });


    gameParticles =
        gameParticles.filter(
            particle =>
                particle.life > 0
        );

}


function drawGalaxyDefender(){

    gameContext.clearRect(
        0,
        0,
        gameCanvas.width,
        gameCanvas.height
    );


    const backgroundGradient =
        gameContext.createLinearGradient(
            0,
            0,
            0,
            gameCanvas.height
        );


    backgroundGradient.addColorStop(
        0,
        "#050520"
    );


    backgroundGradient.addColorStop(
        1,
        "#010108"
    );


    gameContext.fillStyle =
        backgroundGradient;


    gameContext.fillRect(
        0,
        0,
        gameCanvas.width,
        gameCanvas.height
    );


    gameContext.fillStyle =
        "rgba(255,255,255,.8)";


    gameStars.forEach(star => {

        gameContext.fillRect(
            star.x,
            star.y,
            star.size,
            star.size
        );

    });


    drawPlayerShip();


    gameContext.fillStyle =
        "#64d8ff";


    gameContext.shadowColor =
        "#4da6ff";


    gameContext.shadowBlur = 10;


    gameBullets.forEach(bullet => {

        gameContext.fillRect(
            bullet.x,
            bullet.y,
            bullet.width,
            bullet.height
        );

    });


    gameContext.shadowBlur = 0;


    gameEnemies.forEach(enemy => {

        gameContext.save();


        gameContext.translate(

            enemy.x +
            enemy.width / 2,

            enemy.y +
            enemy.height / 2

        );


        gameContext.rotate(
            enemy.rotation
        );


        gameContext.fillStyle =
            "#9b59ff";


        gameContext.strokeStyle =
            "#e1b6ff";


        gameContext.lineWidth = 2;


        gameContext.beginPath();


        const radius =
            enemy.width / 2;


        for(let i = 0; i < 8; i++){

            const angle =
                (Math.PI * 2 / 8) * i;


            const wobble =
                i % 2 === 0
                    ? radius
                    : radius * .72;


            const pointX =
                Math.cos(angle) *
                wobble;


            const pointY =
                Math.sin(angle) *
                wobble;


            if(i === 0){

                gameContext.moveTo(
                    pointX,
                    pointY
                );

            }else{

                gameContext.lineTo(
                    pointX,
                    pointY
                );

            }

        }


        gameContext.closePath();
        gameContext.fill();
        gameContext.stroke();

        gameContext.restore();

    });


    gameParticles.forEach(particle => {

        gameContext.globalAlpha =
            particle.life;


        gameContext.fillStyle =
            "#ffb347";


        gameContext.fillRect(
            particle.x,
            particle.y,
            particle.size,
            particle.size
        );

    });


    gameContext.globalAlpha = 1;

}


function drawPlayerShip(){

    gameContext.save();


    gameContext.translate(
        gamePlayer.x,
        gamePlayer.y
    );


    gameContext.shadowColor =
        "#4da6ff";


    gameContext.shadowBlur = 15;


    gameContext.fillStyle =
        "#65c8ff";


    gameContext.beginPath();


    gameContext.moveTo(
        gamePlayer.width / 2,
        0
    );


    gameContext.lineTo(
        gamePlayer.width,
        gamePlayer.height
    );


    gameContext.lineTo(
        gamePlayer.width / 2,
        gamePlayer.height - 10
    );


    gameContext.lineTo(
        0,
        gamePlayer.height
    );


    gameContext.closePath();
    gameContext.fill();


    gameContext.shadowBlur = 8;


    gameContext.fillStyle =
        "#9b59ff";


    gameContext.fillRect(
        gamePlayer.width / 2 - 5,
        gamePlayer.height - 4,
        10,
        13
    );


    gameContext.restore();

}


document.addEventListener(
    "keydown",
    event => {

        const activeElement =
            document.activeElement;


        const typingInInput =
            activeElement &&
            (
                activeElement.tagName ===
                "INPUT" ||

                activeElement.tagName ===
                "TEXTAREA" ||

                activeElement.isContentEditable
            );


        if(typingInInput){
            return;
        }


        if(
            [
                "ArrowLeft",
                "ArrowRight",
                " ",
                "a",
                "d"
            ].includes(event.key)
        ){

            gameKeys[event.key] = true;

        }


        if(
            gameRunning &&
            event.key === " "
        ){

            event.preventDefault();

        }

    }
);


document.addEventListener(
    "keyup",
    event => {

        gameKeys[event.key] = false;

    }
);


window.addEventListener(
    "resize",
    resizeGameCanvas
);


window.addEventListener(
    "DOMContentLoaded",
    () => {

        const startButton =
            document.querySelector(
                "#gameStartButton"
            );

        const overlayButton =
            document.querySelector(
                "#overlayStartButton"
            );


        if(startButton){

            startButton.onclick =
                startGalaxyDefender;

        }


        if(overlayButton){

            overlayButton.onclick =
                startGalaxyDefender;

        }


        updateGameInterface();

    }
);
