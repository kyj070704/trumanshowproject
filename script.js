var state = false;

function imgchange() {
  var sel = document.getElementById("sceneSelect");
  var img = document.getElementById("sceneImg");
  img.src = sel.value;
}

function textstyle() {
  var p1 = document.getElementById("point1");
  var p2 = document.getElementById("point2");

  if (state == false) {
    p1.style.color = "#b91c1c";
    p1.style.backgroundColor = "#fef08a";
    p2.style.color = "#b91c1c";
    p2.style.backgroundColor = "#fef08a";
    state = true;
  } else {
    p1.style.color = "#1e293b";
    p1.style.backgroundColor = "transparent";
    p2.style.color = "#1e293b";
    p2.style.backgroundColor = "transparent";
    state = false;
  }
}