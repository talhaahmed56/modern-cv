
let myPic = document.getElementById("my-pic")
let picButton = document.getElementById("pic-button")

function myImage() {
    if (picButton.innerText === "Show Image") {
        myPic.style.display = "block"
        picButton.innerText = "Hide Image"
    }
    else {
        myPic.style.display = "none"
        picButton.innerText = "Show Image"
    }
}

let para = document.getElementById("para")
let para_button = document.getElementById("para_button")
function showPara (){
    if(para_button.innerText === "showPara"){
        para.style.display = "block"
        para_button.innerText = "hidePara"
    } else{
        para.style.display = "none"
        para_button.innerText = "showPara"
    }
    }
let form = document.getElementById("form")
let form_button = document.getElementById("form_button")
function showForm() {
  if (form_button.innerText === "Show Form") {
    form.style.display = "block";
    form_button.innerText = "Hide Form";
  } else {
    form.style.display = "none";
    form_button.innerText = "Show Form";
  }
}

function checkForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let msg = document.getElementById("msg").value;

  if (name === "" || email === "" || msg === "") {
    alert("please fill all input fields");
  } else {
    alert("Your form has been submitted");
  }
}
let my_skills = document.getElementById("my_skills")
let showSkills_btn = document.getElementById("showSkills_btn")
function showSkills() {
  if (showSkills_btn.innerText === "Show Skills") {
    my_skills.style.display = "block";
    showSkills_btn.innerText = "Hide Skills";
  } else {
    my_skills.style.display = "none";
    showSkills_btn.innerText = "Show Skills";
  }
}
