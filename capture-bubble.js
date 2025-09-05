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

baby.addEventListener("click", e => {
    // no longer affect parent divs
    e.stopPropagation();
    console.log("Goo Goo Ga Ga");
})

child.addEventListener("click", e=>{
    console.log("Hehe");
})

div.addEventListener("click", e=>{
    console.log("ahem");
})

baby.addEventListener("click", e => {
    console.log("Goo Goo Ga Ga");
}, {capture:true})

child.addEventListener("click", e=>{
    console.log("Hehe");
}, {capture:true})

div.addEventListener("click", e=>{
    console.log("ahem");
}, {capture:true})