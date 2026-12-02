/* ▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩ HIDE HEADER ON SCROLL ▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩ */
// var prevScrollpos = window.scrollY;
// window.onscroll = function() {
// var currentScrollPos = window.scrollY;
//   if (prevScrollpos > currentScrollPos) {
//     document.getElementById("b47-header").style.top = "0";
//   } else 
//   if (currentScrollPos > "50")
//   {
//     document.getElementById("b47-header").style.top = "-200px"; /* adjust this value to the height of your header */
//   }
//   prevScrollpos = currentScrollPos;
// }
/* ▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩ CLOSE POPUP ON CLICK ▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩▩ */
jQuery(function($){
  $(document).on('click','.elementor-location-popup a', function (event) {
  elementorProFrontend.modules
    .popup.closePopup( {},
    event);
    });
  });