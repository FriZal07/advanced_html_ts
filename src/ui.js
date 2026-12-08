export default function ui_load() {
    const app = document.getElementById("app");
    
    // 1. Inject the HTML string
    app.innerHTML = 
    `   <div id="container">
            <div id="top_container">
            </div>
            <div id="middle_container">
                <div id="counter"></div>
                <div id="counter2" aria-label="Left Blue "></div>
                <div id="counter3" aria-label="Right Blue "></div>
                <div id="counter4"></div>
            </div>
            <div id="bottom_container">

            </div>
        </div>
    `
    ;
}