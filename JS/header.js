//  function hide(){
//     console.log( document.querySelector(".navlink"));
//     // await document.querySelector(".navlinks").style.display = "none";
// }


// export {hide};
function showlinks(){

document.addEventListener('click',function (e){
 if (e.target.classList.contains('menu_icon')) {
        let link = document.querySelector('.navlink');
        link.classList.toggle('navlink_active');
        e.target.classList.toggle('fa-burger');
        e.target.classList.toggle('fa-xmark');
    }
});

  }
  export  {showlinks};
