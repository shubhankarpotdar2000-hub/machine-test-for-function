var cl = console.log;

// How many characters are in the string "JavaScript"?//


function large(a){
	return a.length ;
	
}

let b = large("JavaScript");
cl(b); 
const result1 = document.getElementById('info1').innerHTML = b;
//----------------------------------------------------------------//
//  What letter is at position 4 in "OpenAI"?//
function position(a){
	return a[4];
}
const c = position("OpenAI");
cl(c);
const result2 = document.getElementById('info2').innerHTML = c;
//--------------------------------------------------------//

//Does "Hello world" begin with "Hello"?//
function begin(a){
	return "Hello" + (a);
}
const d = (begin("  Hello world"));
cl(d);
const result3 = document.getElementById('info3').innerHTML = d;
//----------------------------------------------------------------//

// Convert the string "hello" entirely to uppercase letters. What is the result?//
function toUpperCase(a){
	return a.toUpperCase();
}
const num4 = (toUpperCase("hello"));
cl(num4);
const result4 = document.getElementById('info4').innerHTML = num4;

//---------------------------------------------------------//
//Remove any spaces before or after " Hello ". What remains?//

function space(a){
	return a.trim();
}
const num5 = (space(" Hello "));
cl(num5);
const result5 = document.getElementById('info5').innerHTML = num5;

//---------------------------------------------------------//
//Find the position of the first "a" in "banana". What is the index?//
function firsta(a, b){
	return a.indexOf(b);
}
const num6 = firsta("banana" , "a");
cl(num6);
const result6 = document.getElementById('info6').innerHTML = num6;
//---------------------------------------------------------//
// Check if "JavaScript" contains the word "Script". Is it true or false?//
function contains(a,b){
	return a.includes(b);
}
const num7 = contains("JavaScript", "Script");
cl(num7);
const result7 = document.getElementById('info7').innerHTML = num7;
//---------------------------------------------------------------------//
//Repeat the word "repeat" three times in a row without spaces. What do you get?//
function repeaT (a) {
	return a.repeat(3);
}
const num8 = repeaT("repeat");
cl(num8);
//----------------------------------------------------------//
//What letter is at the third position in "apple"?//
let letter = "apple";
function position(a, b){
	return a.charAt(b);
}
   const num9 = position("apple", 3);cl(num9);
 //--------------------------------------------------------------//
 //10. Change all letters in "Bat" to lowercase. What is the output?//
 function lowercase(a){
	 return a.toLowerCase();
	 }const num10 = lowercase("Bat");
	 cl(num10);
	 
//------------------------------------------------------------//
//11. Break "apple,banana,grape" into parts wherever there is a comma. What array do you get?//
function breakParts(a){
	return  a.split(",");
}
	const num11 = breakParts("apple,banana,grape");
	cl(num11);
	const result11 = document.getElementById('info11').innerHTML = num11;
	//----------------------------------------------------------------//
	// 12. Remove spaces from either end of " JavaScript " and then change all letters to lowercase.What is the result?
	function remove(a){return a.trim().toLowerCase();}const num12 = remove(" JavaScript "const result12 = document.getElementById('info12'//-------------------------------------------------------------------////13. Find where "ss" first appears in "Mississippi". What is the position?//function find(a, b){	return a.indexof(b);}Hconst num13 = find("Mississippi", "jujo");
                                                                                                                           cl(num3);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       