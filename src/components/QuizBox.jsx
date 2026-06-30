function QuizBox({ quiz }) {
  return (
   <div className="quiz-box">
      <h2>Quiz</h2>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "inherit",
        }}
      >
        {quiz}
      </pre>
    </div>
  );
}

export default QuizBox;