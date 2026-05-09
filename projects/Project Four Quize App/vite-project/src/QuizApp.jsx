import React, {  useState } from "react";
import { questions } from "./Question";
import "./App.css";

const QuizApp = () => {
  let [finished, setFineshed] = useState(false);
  let [currentIndex, setCurrentIndex] = useState(0);
  let [selected, setSelected] = useState("");
  let [scroe, setCore] = useState(0);

  //   handleNexQuestion   next questions
  let handleNexQuestion = () => {
    // soo hel inta  uuu suaalo saxay

    if (selected === questions[currentIndex].correctAnswer) {
      setCore(scroe + 1);
    }

    // next
    if (currentIndex < questions.length - 1) {
      // console.log(questions.length -1)
      setCurrentIndex(currentIndex + 1);
      setSelected(""); // <== Reset selected markasta oo su'aal cusub timaado
      // micnaha hadii currentIndex oo haduu ka yaryahay questions.length
      // currentIndex +1 ka dib si autumatic suaasha ku xigto loo gudbinaa
      // console.log(questions[currentIndex+1])
      // "-1 micnaha inta uu currentIndex uu ka yaryahay su’aasha ugu dambeeya sii wad Next"
    } else {
      setFineshed(true);
    }
  };

  // Rest start the Quiz
  let startQuiz = () => {
    setCurrentIndex(0);
    setFineshed(false);
    setSelected("");
    scroe(0);
  };

  // select for the questions

  let hadnleOptions = (e) => {
    console.log(e.target.value);
    setSelected(e.target.value);
  };

  return (
    <>
      {finished ? (
        
        <div class="contaner">
             <div className="header">
            <h2>CA246</h2>
            <i className="fa fa-bars"></i>
          </div>
          <div class="finished-part">
            {/* <h2>Quiz App</h2> */}
            <h4 className="quiz-score">
              Your Score {scroe}/ {questions.length}
            </h4>
            <button onClick={startQuiz}>Restart Quiz</button>
          </div>
        </div>
      ) : (
        <div className="container-quiz">
          <div className="header">
            <h2>CA246</h2>
            <i className="fa fa-bars"></i>
          </div>
          <div className="quiz-score">
            <h4>
              {currentIndex} OF {questions.length}{" "}
            </h4>
            <p>
              Which css property is used to specify the direction in whic flex
              item are laid out within a flex container
            </p>
            <h6>0.5 POINTS</h6>
          </div>
          {/* inputs  */}
          {questions[currentIndex].option.map((option, index) => (
          <div class="container-inputs">
            
              <>
                <div className="letter" id={selected === option ? "add" : ""}>
                  A
                </div>

                <div class="container-input">
                  {/* <input  type="text" name="" id="" placeholder="Align-items"
                 onClick={hadnleOptions} value={option}  checked={selected === option} />
                 <input id="select"  type="radio"  /> */}
                  <input
                    type="text"
                    placeholder="Align-items"
                    onClick={hadnleOptions}
                    value={option}
                    className={selected === option ? "input-selected" : ""}
                  />
                </div>
              </>
           
          </div>
           ))}
          <button
            onClick={handleNexQuestion}
            disabled={!selected}
            class="btn-submit"
          >
            SUMBIT ANSWER
          </button>
        </div>
      )}

      {/* --------------------------------quiz two --------------------------------- */}
    </>
  );
};

export default QuizApp;
