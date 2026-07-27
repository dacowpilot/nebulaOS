let biggestIndex = 1;
let selectedIcon = null;


// ======================
// Galaxy Notes Data
// ======================

let galaxyNotes = [

    {
        title: "Welcome",
        date: "07/24/2026",
        content: `
            <h2>Welcome to Galaxy Notes</h2>

            <p contenteditable="true">
            This is your personal note space inside NebulaOS.
            You can edit this text!
            </p>

            <p contenteditable="true">
            Add your ideas, projects, and thoughts here.
            </p>
        `
    },

    {
        title: "Projects",
        date: "07/24/2026",
        content: `
            <h2>Projects</h2>

            <ul contenteditable="true">
                <li>NebulaOS</li>
                <li>3D Model Converter</li>
                <li>Macropad</li>
                <li>VR Projects</li>
            </ul>
        `
    },

    {
        title: "Ideas",
        date: "07/24/2026",
        content: `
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
// Start OS
// ======================

window.addEventListener("DOMContentLoaded",()=>{


    let welcomeScreen = document.querySelector("#window");
    let notesScreen = document.querySelector("#notes");


    initializeWindow("window");
    initializeWindow("notes");



    // hide notes when starting

    notesScreen.style.display = "none";



    // Center windows

    welcomeScreen.style.left =
    (window.innerWidth - welcomeScreen.offsetWidth)/2 + "px";

    welcomeScreen.style.top =
    (window.innerHeight - welcomeScreen.offsetHeight)/2 + "px";


    notesScreen.style.left =
    (window.innerWidth - notesScreen.offsetWidth)/2 + "px";

    notesScreen.style.top =
    (window.innerHeight - notesScreen.offsetHeight)/2 + "px";




    createGalaxyMenu();

    showGalaxyNote(0);





    // ======================
    // Welcome
    // ======================


    document.querySelector("#welcomeclose").onclick = ()=>{

        closeWindow(welcomeScreen);

        document.querySelector("#welcomeopen").style.display="block";

    };



    document.querySelector("#welcomeopen").onclick = ()=>{

        openWindow(welcomeScreen);

    };






    // ======================
    // Notes Close
    // ======================


    document.querySelector("#notesclose").onclick = (e)=>{

        e.stopPropagation();

        closeWindow(notesScreen);

    };







    // ======================
    // Desktop Icons
    // ======================


    document.querySelectorAll(".icon").forEach(icon=>{


        icon.addEventListener("click",()=>{


            if(selectedIcon){

                selectedIcon.classList.remove("selected");

            }


            icon.classList.add("selected");

            selectedIcon = icon;



            if(icon.id === "notesopen"){


                openWindow(notesScreen);


            }


        });


    });



});








// ======================
// Notes Menu
// ======================


function createGalaxyMenu(){


    let nav = document.querySelector("#noteNav");


    nav.innerHTML = "";


    galaxyNotes.forEach((note,index)=>{


        let button = document.createElement("div");


        button.className = "note-card";


        button.innerHTML = `

            <b>${note.title}</b>

            <br>

            <small>${note.date}</small>

        `;



        button.onclick = ()=>{

            showGalaxyNote(index);

        };



        nav.appendChild(button);



    });



}






function showGalaxyNote(index){


    let note = galaxyNotes[index];


    document.querySelector("#noteContent").innerHTML =
    note.content;


    document.querySelector("#notesTitle").innerHTML =
    "Galaxy Notes - " + note.title;


}








// ======================
// Window System
// ======================


function initializeWindow(id){


    let element = document.querySelector("#"+id);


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


    element.style.zIndex = biggestIndex;


    document.querySelector("#top").style.zIndex =
    biggestIndex + 1;


}








function openWindow(element){


    element.style.display = "block";


    handleWindowTap(element);


}








function closeWindow(element){


    element.style.display = "none";


}









// ======================
// Dragging FIXED
// ======================


function dragElement(element){


    let pos1 = 0;
    let pos2 = 0;
    let pos3 = 0;
    let pos4 = 0;


    // Whether the mouse has moved far enough for this to count
    // as an actual drag yet, rather than a click.

    let dragging = false;


    // Fixed reference point from the original mousedown, used
    // only for the threshold check below (kept separate from
    // pos3/pos4, which track frame-to-frame movement once a
    // real drag is underway).

    let downX = 0;
    let downY = 0;


    // If a mousedown starts a couple pixels off a small button
    // (very easy to do with a real mouse/trackpad) and the code
    // immediately grabs the window, the window shifts under the
    // cursor and the browser never fires a "click" on mouseup,
    // since the element the click began on and the element it
    // ended on no longer line up. Waiting for real movement
    // before treating it as a drag fixes that.

    const DRAG_THRESHOLD = 6;


    let header =
    document.getElementById(element.id+"header");



    header.addEventListener("mousedown", dragMouseDown);




    function dragMouseDown(e){


        // don't drag when clicking X

        if(e.target.closest(".close-button")){

            return;

        }


        dragging = false;

        downX = e.clientX;

        downY = e.clientY;

        pos3 = e.clientX;

        pos4 = e.clientY;


        document.addEventListener("mousemove", moveElement);

        document.addEventListener("mouseup", stopDrag);



    }






    function moveElement(e){


        if(!dragging){


            // Still within the click-tolerance zone — don't move

            // the window yet, so a normal click can register.

            if(Math.abs(e.clientX - downX) < DRAG_THRESHOLD &&
               Math.abs(e.clientY - downY) < DRAG_THRESHOLD){

                return;

            }


            dragging = true;

            handleWindowTap(element);


            // Start tracking movement fresh from this point, so

            // crossing the threshold doesn't itself jump the

            // window by the whole distance moved so far.

            pos3 = e.clientX;

            pos4 = e.clientY;

            return;


        }


        pos1 = pos3 - e.clientX;

        pos2 = pos4 - e.clientY;

        pos3 = e.clientX;

        pos4 = e.clientY;



        element.style.top =
        element.offsetTop - pos2 + "px";


        element.style.left =
        element.offsetLeft - pos1 + "px";


    }







    function stopDrag(e){


        document.removeEventListener("mousemove", moveElement);

        document.removeEventListener("mouseup", stopDrag);


        // If the window never actually moved (the press stayed

        // inside the click-tolerance zone) and the mouse came up

        // over the close button, treat it as a click on that

        // button. This covers the case where the press started a

        // few px off the button — the browser won't always fire a

        // native "click" there since the press and release didn't

        // begin on the same element.

        if(!dragging && e.target.closest(".close-button")){

            e.target.closest(".close-button").click();

        }


        dragging = false;


    }


}