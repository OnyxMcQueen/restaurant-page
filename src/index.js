import "./style.css";

import loadHome from "./js/home";
import loadMenu from "./js/menu";
import loadAbout from "./js/about";

const content = document.querySelector('#content');
const navbar = document.querySelector('.navbar');

document.addEventListener('DOMContentLoaded', (event) => {
  content.appendChild(loadHome());
});

navbar.addEventListener('click', (event) => {
  const button = event.target.closest('.btn');

  if(!button) return

  if(button.classList.contains('btn-home')){
    clearContent()
    content.appendChild(loadHome())
  } else if (button.classList.contains('btn-menu')) {
    clearContent()
    content.appendChild(loadMenu())
  } else if (button.classList.contains('btn-about')) {
    clearContent()
    content.appendChild(loadAbout())
  }

});

function clearContent(){
  content.innerHTML = ``;
}