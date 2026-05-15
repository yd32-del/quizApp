import data from './data.json' with { type: 'json' };

const quizContainer = document.getElementById("container");
const startBtn = document.getElementById("start");
const multiChoiceNum = 4;
var questionCounter = 0;
let correctAnswers = 0;

// class Quiz {
//     constructor(question, answerArr, correctAnswer){
//         this.question = question;
//         this.answerArr = answerArr;
//         this.correctAnswer = correctAnswer;
//         //apend the questionCOnt to qui Cont
//         //append h1 and choice conatiner 
//         // const questionContainer = quizContainer.createElement("div");
        
       
//     }
//     getContainer(){
//         return this.quizContainer; //Everytie Quiz is intialised the parent container is returned
//     }

// }

// class MultiChoice {
//     constructor(answerArr, correctAnswer){
//         this.answerArr = answerArr;
//         this.correctAnswer = correctAnswer;
//         //Need to add each answer to an a tag
//         //Have a record of correcr answer
//     }
//     getMultiChoice(){

//     }
// }

// class Question {
//     constructor(question){
//         // this.question = question;
//         this.h1 = document.createElement("h1");
//         this.h1.value = question;
//     }
//     getTitle(){
//         return this.h1;
//     }
// }
var createQuiz = () => {
    const h1 = document.createElement("h1");
    const choiceContainer = document.createElement("div");
    const submitButton = document.createElement("button");
   startBtn.remove()
    submitButton.innerText = "Submit";
    h1.innerText = "Hi"
    choiceContainer.classList.add("choice-container");
    for(let i = 0; i < multiChoiceNum; i++){
        const a = document.createElement("a");
        a.addEventListener("click", selected);
        a.innerText = null;
        a.classList.add("choice");
        choiceContainer.appendChild(a);
    }
    submitButton.addEventListener("click", submitAnswer);
    quizContainer.appendChild(h1);
    quizContainer.appendChild(choiceContainer);
    quizContainer.appendChild(submitButton);

}

var submitAnswer = (e) => {
    // console.log("Hi");
    const choice = e.target;
    const allChoices = choice.parentElement.querySelectorAll("a");      
    console.log(e);
    var selected = 0;
    allChoices.forEach((ele, index) => {
        if(ele.style.backgroundColor == "red" && 
            ele.innerText == data[questionCounter].correctAnswer){
            selected = 1;
            correctAnswers++;
        } else if(ele.style.backgroundColor == "red"){
            selected = 1;
        }
        ele.style.backgroundColor = "rgba(48, 45, 250, 1)";
    })
    if (!selected) {
        alert("Please select a value");
    } else {
        questionCounter++;
        updateQuiz();
    }
   

}
var selected = (e) => {
    const choice = e.target;
    // const allChoices = choice.parentNode.childNodes;
    const allChoices = choice.parentElement.querySelectorAll("a");
    console.log("Hi", allChoices);
    allChoices.forEach((ele, index) => {
        ele.style.backgroundColor = "rgba(48, 45, 250, 1)";
    })
    choice.style.backgroundColor = "red";
    // console.log("dataatta", data[questionCounter].correctAnswer);
}

var updateQuiz = () => {
    console.log("hello", correctAnswers);
    const h1 = quizContainer.querySelector("h1");
    const multiArr = quizContainer.querySelectorAll("a");
    console.log("What", multiArr);
    if(data[questionCounter] == null){
        endQuiz();
    } else {
        h1.innerText = data[questionCounter].question;
        multiArr.forEach((ele, index) => {
            ele.innerText = data[questionCounter].answers[index];
        })
    }
    
    console.log(h1);
}

var endQuiz = () => {
    console.log("ended");
    quizContainer.replaceChildren()
    // const percentage = 
    quizContainer.innerText = "Correct Answers: " + correctAnswers + "\n Percentage: " + Math.round(correctAnswers/ questionCounter * 100) + "%";
    if()
    
}

var startQuiz = (e) => {
    // console.log("hello", e.target);
    //create the quiz
    createQuiz();
    //Update the  elements with proper questions
    updateQuiz();

    // const h1 = document.createElement("h1");
    // const button = document.createElement("button");
    // const div = document.createElement("div");
    // quizContainer.appendChild(h1);
    // quizContainer.appendChild
    //Render questions to contaienr
    //Remove existing child elements first
}



startBtn.addEventListener("click", startQuiz);

