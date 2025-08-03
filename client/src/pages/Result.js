export default function Result() {
  const score = localStorage.getItem('quizScore')
  const total = localStorage.getItem('total')
  return (
    <div className="container text-center mt-5">
      <h2>Your Score</h2>
      <h3>{score} / {total}</h3>
    </div>
  )
}
