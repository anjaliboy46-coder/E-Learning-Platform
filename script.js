window.onload = function(){
    let current = JSON.parse(localStorage.getItem("currentResult"));
    document.getElementById("scoreDisplay").innerText=`${current.score}/10`;

    let suggestions=[], courses=[];
    if(current.score===10){
        suggestions = [
            "Excellent! You have mastered all concepts.",
            "Focus on advanced JS frameworks like React or Angular.",
            "Work on real projects to enhance portfolio.",
            "Try backend integration with Node.js & MongoDB.",
            "Explore DevOps and cloud deployment for full-stack skills."
        ];
        courses = [
            {name:"FreeCodeCamp Full Stack", link:"https://www.freecodecamp.org/learn/"},
            {name:"MDN JavaScript", link:"https://developer.mozilla.org/en-US/docs/Web/JavaScript"},
            {name:"React Docs", link:"https://reactjs.org/docs/getting-started.html"},
            {name:"Node.js Guide", link:"https://nodejs.dev/learn"},
            {name:"Docker for Beginners", link:"https://www.docker.com/get-started"}
        ];
    } else if(current.score>=7){
        suggestions = [
            "Good! Improve Advanced JS & Backend skills.",
            "Practice more on DOM manipulation and event handling.",
            "Work on mini projects to improve confidence.",
            "Learn APIs and data fetching.",
            "Try JavaScript challenges on Codewars or HackerRank."
        ];
        courses = [
            {name:"JS Course - W3Schools", link:"https://www.w3schools.com/js/"},
            {name:"Frontend Roadmap", link:"https://roadmap.sh/frontend"},
            {name:"Advanced JS Tutorial", link:"https://www.youtube.com/watch?v=PkZNo7MFNFg"},
            {name:"CSS & HTML Mastery", link:"https://www.freecodecamp.org/learn/responsive-web-design/"},
            {name:"Node.js Tutorial", link:"https://www.youtube.com/watch?v=RLtyhwFtXQA"}
        ];
    } else {
        suggestions = [
            "Needs Improvement. Focus on HTML, CSS, JS basics.",
            "Practice simple web projects.",
            "Follow interactive tutorials.",
            "Understand HTML structure, styling, and JS basics.",
            "Build mini-projects to reinforce learning."
        ];
        courses = [
            {name:"HTML Tutorial - W3Schools", link:"https://www.w3schools.com/html/"},
            {name:"CSS Tutorial - W3Schools", link:"https://www.w3schools.com/css/"},
            {name:"JS Basics - FreeCodeCamp", link:"https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/basic-javascript/"},
            {name:"Responsive Web Design", link:"https://www.freecodecamp.org/learn/responsive-web-design/"},
            {name:"JS Crash Course", link:"https://www.youtube.com/watch?v=hdI2bqOjy3c"}
        ];
    }

    let sugList = document.getElementById("suggestionsList");
    sugList.innerHTML="";
    suggestions.forEach(s=>{
        let li=document.createElement("li");
        li.innerText=s;
        sugList.appendChild(li);
    });

    let ul = document.getElementById("courses");
    ul.innerHTML="";
    courses.forEach(c=>{
        let li=document.createElement("li");
        li.innerHTML=`<a href="${c.link}" target="_blank">${c.name}</a>`;
        ul.appendChild(li);
    });

    if(current.score!==10) document.getElementById("certificateBtn").style.display="none";
}

function downloadCertificate(){
    let current = JSON.parse(localStorage.getItem("currentResult"));
    let data=`Certificate of Completion\n\nStudent Name: ${current.name}\nEmail: ${current.email}\nScore: ${current.score}/10\n\nCongratulations! Keep learning.`;
    let blob = new Blob([data], {type:'text/plain'});
    let a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=`${current.name}_Certificate.txt`;
    a.click();
}