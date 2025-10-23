/*list/grid view*/
const li_links = document.querySelectorAll(".links ul li");
const view_wraps = document.querySelectorAll(".view_wrap");

li_links.forEach(function (link){
 link.addEventListener("click", function(){
  li_links.forEach(function(item){
   item.classList.remove("active");
  })
  link.classList.add("active");
  const li_view = link.getAttribute("data-view");
  view_wraps.forEach(function(view){
  view.style.display = "none";
  })
  if(li_view == "list-view"){
    document.querySelector("." + li_view).style.display = "block"
  }
  else{
    document.querySelector("." + li_view).style.display = "block"
  }
 })
})
/*Social Media Share Button*/
var share_btn = document.querySelector(".share_btn");
	var toggle_button = document.querySelector(".toggle_button");

	share_btn.addEventListener("click", function(){
		toggle_button.classList.toggle("active");
	})
  