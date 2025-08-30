const button=document.querySelector('#btn');
const info=document.querySelector("#info");
function toggleDarkMode () {
  document.body.classList.toggle("dark-mode");
  info.textContent="Switch to Light Mode";
  if(document.body.classList.contains("dark-mode")){
    button.textContent="Light Mode";
  }
  else{
        button.textContent="Dark Mode";
        info.textContent="Switch to Dark Mode";
    } 
}
button.addEventListener("click",toggleDarkMode);