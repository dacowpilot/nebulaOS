let biggestIndex = 1;
let selectedIcon = null;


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



    initializeWindow("window");

    initializeWindow("notes");

    initializeWindow("settings");



    centerWindow(welcome);

    centerWindow(notes);

    centerWindow(settings);



    createGalaxyMenu();

    showGalaxyNote(0);




    // ======================
    // Welcome Window
    // ======================


    document.querySelector("#welcomeclose").onclick=()=>{

        closeWindow(welcome);

        document.querySelector("#welcomeopen")
        .style.display="block";

    };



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



    document.querySelector("#notesclose")
    .onclick=()=>{

        closeWindow(notes);

    };



    // ======================
    // Settings Window
    // ======================


    document.querySelector("#settingsopen")
    .onclick=()=>{

        openWindow(settings);

    };


    document.querySelector("#settingsclose")
    .onclick=()=>{

        closeWindow(settings);

    };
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


    element.style.left =
    (window.innerWidth-element.offsetWidth)/2+"px";


    element.style.top =
    (window.innerHeight-element.offsetHeight)/2+"px";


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
    document.querySelector("#"+id);



    addWindowTapHandling(element);


    dragElement(element);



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


    element.style.display="block";


    handleWindowTap(element);


}








function closeWindow(element){


    element.style.display="none";


}









// ======================
// Drag System
// ======================


function dragElement(element){


    let header =
    document.getElementById(element.id+"header");



    let pos1 = 0;

    let pos2 = 0;

    let pos3 = 0;

    let pos4 = 0;



    header.onmousedown = dragMouseDown;





    function dragMouseDown(e){


        pos3 = e.clientX;

        pos4 = e.clientY;



        document.onmouseup = closeDragElement;

        document.onmousemove = elementDrag;



    }





    function elementDrag(e){


        pos1 = pos3 - e.clientX;

        pos2 = pos4 - e.clientY;



        pos3 = e.clientX;

        pos4 = e.clientY;





        element.style.top =
        (element.offsetTop - pos2) + "px";



        element.style.left =
        (element.offsetLeft - pos1) + "px";



    }






    function closeDragElement(){


        document.onmouseup = null;

        document.onmousemove = null;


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