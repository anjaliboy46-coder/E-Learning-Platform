const result = JSON.parse(localStorage.getItem("currentResult") || "{}");

const score = result.score || 0;

document.getElementById("scoreText").innerText =
"Your Score: " + score + "/15";

const suggestionBox = document.getElementById("suggestions");
const courseBox = document.getElementById("courses");

let suggestions="";
let courses="";


// ⭐ FULL MARKS
if(score==15){

suggestions = `
<h3>Excellent Performance!</h3>
<p>You have strong knowledge of programming basics.</p>

<b>Advanced Learning Tips</b>
<ul>
<li>Start building real web projects</li>
<li>Learn backend development</li>
<li>Practice Data Structures</li>
<li>Contribute to GitHub projects</li>
</ul>
`;

courses = `
<h3>Advanced Level Courses</h3>

<a href="https://www.freecodecamp.org/learn/" target="_blank">
FreeCodeCamp Full Stack Course
</a>

<a href="https://developer.mozilla.org/en-US/" target="_blank">
MDN Web Development Docs
</a>

<a href="https://www.youtube.com/watch?v=rfscVS0vtbw" target="_blank">
Python Full Course
</a>

<a href="https://www.youtube.com/watch?v=PkZNo7MFNFg" target="_blank">
JavaScript Full Course
</a>

<a href="https://cs50.harvard.edu/x/" target="_blank">
Harvard CS50 Computer Science
</a>
`;

document.getElementById("certificateBtn").style.display="inline-block";

}



// ⭐ 10–14 SCORE
else if(score>=10){

suggestions = `
<h3>Good Performance</h3>

<p>You understand programming basics well.</p>

<b>Improve These Skills</b>

<ul>
<li>JavaScript DOM</li>
<li>Problem solving</li>
<li>Backend basics</li>
<li>Debugging code</li>
</ul>
`;

courses = `
<h3>Recommended Courses</h3>

<a href="https://www.youtube.com/watch?v=W6NZfCO5SIk" target="_blank">
JavaScript Basics
</a>

<a href="https://www.youtube.com/watch?v=_uQrJ0TkZlc" target="_blank">
Python Beginner Course
</a>

<a href="https://www.freecodecamp.org/" target="_blank">
FreeCodeCamp Practice
</a>

<a href="https://www.w3schools.com/" target="_blank">
W3Schools Tutorials
</a>
`;

}



// ⭐ 5–9 SCORE
else if(score>=5){

suggestions = `
<h3>Beginner Level</h3>

<p>You need more practice on programming basics.</p>

<b>Suggestions</b>

<ul>
<li>Practice coding daily</li>
<li>Understand programming logic</li>
<li>Write simple programs</li>
<li>Build small HTML pages</li>
</ul>
`;

courses = `
<h3>Learning Resources</h3>

<a href="https://www.youtube.com/watch?v=KJgsSFOSQv0" target="_blank">
C Programming Tutorial
</a>

<a href="https://www.youtube.com/watch?v=_uQrJ0TkZlc" target="_blank">
Python Full Course
</a>

<a href="https://www.youtube.com/watch?v=pQN-pnXPaVg" target="_blank">
HTML Full Course
</a>

<a href="https://www.w3schools.com/python/" target="_blank">
Python Practice
</a>
`;

}



// ⭐ BELOW 5
else{

suggestions = `
<h3>You Need More Practice</h3>

<p>Don't worry! Start from the basics.</p>

<b>Practice Tips</b>

<ul>
<li>Learn programming fundamentals</li>
<li>Watch beginner tutorials</li>
<li>Practice coding daily</li>
<li>Build simple programs</li>
</ul>
`;

courses = `
<h3>Beginner Tutorials</h3>

<a href="https://www.youtube.com/watch?v=8PopR3x-VMY" target="_blank">
Programming Basics
</a>

<a href="https://www.youtube.com/watch?v=_uQrJ0TkZlc" target="_blank">
Python for Beginners
</a>

<a href="https://www.youtube.com/watch?v=pQN-pnXPaVg" target="_blank">
HTML Full Course
</a>

<a href="https://www.geeksforgeeks.org/c-programming-language/" target="_blank">
C Programming Guide
</a>
`;

}

suggestionBox.innerHTML=suggestions;
courseBox.innerHTML=courses;


// ⭐ Certificate download (only full score)

document.getElementById("certificateBtn").onclick=function(){

const { jsPDF } = window.jspdf || {};

if(!jsPDF){
alert("Certificate feature requires jsPDF library");
return;
}

const doc = new jsPDF();

doc.setFontSize(22);
doc.text("Certificate of Achievement",20,40);

doc.setFontSize(16);
doc.text("This certifies that",20,70);

doc.text(result.name + " ("+result.email+")",20,85);

doc.text("has successfully completed",20,100);

doc.text("Programming Basics Quiz",20,115);

doc.text("Score : 15 / 15",20,130);

doc.save("certificate.pdf");

};


// exit

function exitQuiz(){

window.location="choose.html";

}