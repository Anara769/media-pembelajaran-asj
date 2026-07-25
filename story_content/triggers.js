function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5hARmH6JAkM":
        Script1();
        break;
      case "6gcW7k2Q2EB":
        Script2();
        break;
      case "5xnR6SnXAQU":
        Script3();
        break;
      case "5yAH0D44WE2":
        Script4();
        break;
      case "5r2GXszc2M0":
        Script5();
        break;
      case "6RuiaUAgdSH":
        Script6();
        break;
      case "6TVpptEu1hR":
        Script7();
        break;
      case "5eMEuWg6Ax3":
        Script8();
        break;
      case "6BbjqxTmdfM":
        Script9();
        break;
  }
}

window.InitExecuteScripts = function()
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
window.Script1 = function()
{
  const target = object('5gSmqLq4jwa');
const duration = 750;
const easing = 'ease-out';
const id = '65atVJf72sO';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  const target = object('5gSmqLq4jwa');
const duration = 750;
const easing = 'ease-out';
const id = '5qk01qUiQDm';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script3 = function()
{
  const target = object('65fZKI8H69p');
const duration = 750;
const easing = 'ease-out';
const id = '65atVJf72sO';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('65fZKI8H69p');
const duration = 750;
const easing = 'ease-out';
const id = '5qk01qUiQDm';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('6dGIlxKG8Nz');
const duration = 750;
const easing = 'ease-out';
const id = '65atVJf72sO';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6dGIlxKG8Nz');
const duration = 750;
const easing = 'ease-out';
const id = '5qk01qUiQDm';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('5wuRtHa4SH2');
const duration = 750;
const easing = 'ease-out';
const id = '65atVJf72sO';
const shrinkAmount = 0.2;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 - shrinkAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('5wuRtHa4SH2');
const duration = 750;
const easing = 'ease-out';
const id = '5qk01qUiQDm';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
