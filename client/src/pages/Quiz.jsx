import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Timer from "../components/Timer";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/questions")
      .then(res => setQuestions(res.data))
      .catch(err => console.error("Error fetching questions:", err));
  }, []);

  const handleAnswerSelect = (optionIndex) => {
    const q = questions[current];

    setSelectedAnswers(prev => [
      ...prev.filter(ans => ans.id !== q._id.toString()),
      { id: q._id.toString(), selected: optionIndex }
    ]);

    nextQuestion();
  };

  const nextQuestion = () => {
    if (current + 1 < questions.length) {
      setCurrent(prev => prev + 1);
    } else {
      submitQuiz();
    }
  };

  const handleTimeUp = () => {
    const q = questions[current];
    const alreadyAnswered = selectedAnswers.find(ans => ans.id === q._id.toString());
    if (!alreadyAnswered) {
      setSelectedAnswers(prev => [
        ...prev,
        { id: q._id.toString(), selected: null }
      ]);
    }
    nextQuestion();
  };

  const submitQuiz = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/submit", {
        answers: selectedAnswers
      });
      navigate("/result", { state: res.data });
    } catch (error) {
      console.error("Error submitting quiz", error);
    }
  };

  if (questions.length === 0) return <div className="text-white text-center mt-10">Loading...</div>;

  const question = questions[current];

  return (
    <div className="max-w-xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6 text-white">
        <h2 className="text-xl md:text-2xl font-semibold">
          Question {current + 1}/{questions.length}
        </h2>
        <Timer key={current} initialSeconds={30} onTimeUp={handleTimeUp} />
      </div>

      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-6">
        <p className="text-white text-lg md:text-xl font-medium mb-6">{question.questions}</p>

        <div className="flex flex-col gap-4">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswerSelect(i)}
              className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-3 rounded-xl text-left transition duration-200 shadow-md hover:shadow-lg"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
