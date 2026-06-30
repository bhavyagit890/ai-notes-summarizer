import { useState } from "react";
import NotesInput from "./components/NotesInput";
import SummaryBox from "./components/SummaryBox";
import SummarizeButton from "./components/SummarizeButton";
import CopyButton from "./components/CopyButton";
import QuizBox from "./components/QuizBox";

function App() {
  const [notes, setNotes] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [quiz, setQuiz] = useState("");
const [quizLoading, setQuizLoading] = useState(false);

  const handleSummarize = async () => {
    console.log("Button clicked");

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/summarize",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            notes: notes,
          }),
        }
      );

      console.log("Response status:", response.status);

      const data = await response.json();

      console.log("Data received:", data);

      setSummary(data.summary);
    } catch (error) {
      console.error("Error:", error);
      setSummary("Something went wrong.");
    }

    setLoading(false);
  };
  const handleQuiz = async () => {
  setQuizLoading(true);

  const response = await fetch(
    "http://localhost:5000/quiz",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        notes,
      }),
    }
  );

  const data = await response.json();

  setQuiz(data.quiz);

  setQuizLoading(false);
};

  return (
    <>
      <h1>AI Notes Summarizer</h1>

      <NotesInput
        notes={notes}
        setNotes={setNotes}
      />

      <p>Characters: {notes.length}</p>

      <p>
        Words: {
          notes.trim() === ""
            ? 0
            : notes.trim().split(/\s+/).length
        }
      </p>

    <div className="button-container">
  <SummarizeButton
    onSummarize={handleSummarize}
    loading={loading}
  />

  <button
    onClick={handleQuiz}
    disabled={quizLoading}
  >
    {quizLoading ? "Generating Quiz..." : "Generate Quiz"}
  </button>
</div>

      {summary && (
  <>
    <SummaryBox summary={summary} />
    <CopyButton summary={summary} />
  </>
)}
{quiz && (
  <QuizBox quiz={quiz} />
)}
    </>
  );
}

export default App;