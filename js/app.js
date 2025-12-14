let navBtn = document.querySelector (`nav button`)
let sideBar = document.querySelector (`.sidebar`)

function openSidebar (){
  sideBar.classList.add (`show`)

}

navBtn.addEventListener(`click`, openSidebar)

let closeBtn = document.querySelector (`aside button`)

function closeSidebar (){
  sideBar.classList.remove(`show`)
}
closeBtn.addEventListener(`click`, closeSidebar)

sideBar.addEventListener(`click`,closeSidebar)