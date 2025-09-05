const body = document.body;
const div = document.createElement('div');
const child = document.createElement('div');
const baby = document.createElement('div');
body.append(div);
div.append(child);
child.append(baby);

body.style.maxWidth = "600px";
body.style.margin = "20px auto";
div.style.width = "200px";
div.style.height = "200px";
div.style.backgroundColor= "purple";
div.style.display = "flex";
div.style.alignItems = "center";
div.style.justifyContent = "center";
child.style.width = "100px";
child.style.height = "100px";
child.style.backgroundColor = "blue";
child.style.display = "flex";
child.style.alignItems = "center";
child.style.justifyContent = "center";
baby.style.width="20px";
baby.style.height="20px";
baby.style.backgroundColor="green";

function addGlobalEventListener(type, selector, callback){
    document.addEventListener(type, e => {
    if(e.target.matches(selector)) callback(e)
    })
};

addGlobalEventListener("click", "div", e => {
    console.log("I'm a square");
})