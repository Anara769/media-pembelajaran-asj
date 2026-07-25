window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script9 = function()
{
  var player = GetPlayer();

var data = {

nama: player.GetVar("NamaPeserta"),

nilai_dhcp: player.GetVar("Quiz_DHCP_Score"),

nilai_remote: player.GetVar("Quiz_Remote_Score"),

nilai_evaluasi: player.GetVar("Evaluasi_Score")

};

fetch("https://script.google.com/macros/s/AKfycby3KaKR9UUbDXSY_wLzgJCerKVHUWCBbEekuVBkwimCEneeNZVOk6bavq1ZiTl9FNtqPQ/exec",{

method:"POST",

body:JSON.stringify(data)

})
.then(r=>r.text())
.then(console.log)
.catch(console.error);
}

};
