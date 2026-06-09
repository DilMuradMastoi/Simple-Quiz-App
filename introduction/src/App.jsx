import axios from "axios";
import React , {useRef , useState , useEffect} from "react";
import shuffleArray from 'shuffle-array';




const App = () => {
    const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const [result, setResult] = useState(false);
  const [marks, setMarks] = useState(0)

const input = useRef([]);

useEffect(() => {
    axios('https://the-trivia-api.com/v2/questions')
.then(res => {
  console.log(res.data);
  setQuestion(res.data);
})
.catch((err) => {
console.log(err);
setError(true);
})
.finally(() => {
  setLoading(false);
})
} , [])

//  next

const nextQuestion = () => {
  const selectedOption = input.current.find(item => item && item.checked ) ;
  console.log(selectedOption.value);
  console.log(question[index].correctAnswer);

  question[index].correctAnswer === selectedOption.value ? setMarks(marks + 10) : null ;
    index < 9 ? setIndex(index + 1) : setResult(true) ;

} 
return ( 
 <>
     <h1>Quiz App {marks}</h1>
      {loading && <h1>Loading...</h1>}
      {error && <h1>Error occured</h1>}
      {result && <h1>You got  {marks} / 100</h1>}
      {question && !result && <div className="question" key={question[index].id}>
        <h1> Q {index + 1} : {question[index].question.text}</h1>
        {shuffleArray ([...question[index].incorrectAnswers , question[index].correctAnswer ]).map((item , index) => {
          return <div key={`option${index}`} >
            <input type="radio" name="question" value={item} id={index} ref={el => input.current[index] = el} />
            <label htmlFor={index}>{item} </label>
          </div>
        })}
            <button onClick={nextQuestion}>Next </button>

      </div> }



 </>
)



  }


export default App ;

