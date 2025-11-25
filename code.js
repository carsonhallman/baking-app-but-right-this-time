onEvent("basics", "click", function( ) {
  setScreen("Basics");
  console.log("basics clicked!");
});
onEvent("advicebutton", "click", function( ) {
	setScreen("advicescreen");
	console.log("advicebutton clicked!");
});
onEvent("recipesbutton", "click", function( ) {
	setScreen("recipescreen");
	console.log("recipes clicked!");
});
onEvent("urfeedbutto", "click", function( ) {
  setScreen("urfeedscreen");
  console.log("ur feed clicked or whateva");
});
onEvent("backarrowurfeed", "click", function( ) {
  setScreen("mainpage");
  console.log("returned to home screen");
});
onEvent("backarrowbasics", "click", function( ) {
  setScreen("mainpage");
  console.log("returned to home screen whateva whateva");
});
onEvent("backarrowrecipe", "click", function( ) {
  setScreen("mainpage");
});
onEvent("backarrowadvice", "click", function( ) {
  setScreen("mainpage");
});
onEvent("scroll", "click", function( ) {
  playSound("assets/scrolling.mp3", false);
});
onEvent("advicehenry", "click", function( ) {
  playSound("assets/henry.mp3", false);
});
onEvent("adviceunicorn", "click", function( ) {
  playSound("assets/unicorn.mp3", false);
});
onEvent("advicezurky", "click", function( ) {
  playSound("assets/zurky.mp3", false);
});
