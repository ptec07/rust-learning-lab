import { useMemo, useState } from 'react'
import './App.css'
import { getLesson, lessons, levels, type Lesson, type Quiz } from './content/lessons'
import { emptyProgress, readProgress, writeProgress, type Progress } from './features/progress/progress'
import { gradeCodeCompletion, gradeShortAnswer } from './features/quiz/quiz'

function routeFromLocation() {
  const path = window.location.pathname
  if (path === '/lessons') return { page: 'lessons' as const }
  const lessonMatch = path.match(/^\/lesson\/([^/]+)$/)
  if (lessonMatch) return { page: 'lesson' as const, lessonId: lessonMatch[1] }
  return { page: 'home' as const }
}

function useRoute() {
  const [route, setRoute] = useState(routeFromLocation)

  function navigate(path: string) {
    window.history.pushState({}, '', path)
    setRoute(routeFromLocation())
  }

  return { route, navigate }
}

function useProgress() {
  const [progress, setProgress] = useState<Progress>(() => readProgress())

  function update(next: Progress) {
    setProgress(next)
    writeProgress(next)
  }

  function completeQuiz(lessonId: string, quizId: string) {
    const completedQuizIds = [...new Set([...progress.completedQuizIds, quizId])]
    const lesson = getLesson(lessonId)
    const lessonQuizIds = lesson?.quizzes.map((quiz) => quiz.id) ?? []
    const completedLessonIds = lessonQuizIds.every((id) => completedQuizIds.includes(id))
      ? [...new Set([...progress.completedLessonIds, lessonId])]
      : progress.completedLessonIds
    update({ ...progress, completedQuizIds, completedLessonIds, lastOpenedLessonId: lessonId })
  }

  function reset() {
    update(emptyProgress())
  }

  return { progress, completeQuiz, reset }
}

function HomePage({ navigate, progress }: { navigate: (path: string) => void; progress: Progress }) {
  const percent = Math.round((progress.completedLessonIds.length / lessons.length) * 100)
  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">공식 문서 기반 · 한국어 자습서 · 브라우저 실습</p>
        <h1>Rust 러닝 랩</h1>
        <p className="hero-copy">
          Rust를 초보에서 심화과정까지 단계별로 익히는 한국어 웹앱입니다. 공식 Rust 문서와 한국어 Rust Book을
          참조하고, 각 레슨마다 playground와 4지선다형, 단답형, 코드완성형 퀴즈를 제공합니다.
        </p>
        <div className="hero-actions">
          <a href="/lessons" onClick={(event) => { event.preventDefault(); navigate('/lessons') }} className="primary-link">
            단계별 커리큘럼 보기
          </a>
          <a href="https://doc.rust-lang.org/stable/" target="_blank" rel="noreferrer">Rust 공식 문서</a>
          <a href="https://github.com/karais89/rust-the-book" target="_blank" rel="noreferrer">한국어 Rust Book</a>
        </div>
      </section>

      <section className="progress-card" aria-label="학습 진행률">
        <strong>{percent}% 완료</strong>
        <div className="meter"><span style={{ width: `${percent}%` }} /></div>
        <p>{progress.completedLessonIds.length} / {lessons.length}개 레슨 완료</p>
      </section>

      <section className="level-grid" aria-label="Rust 학습 단계">
        {levels.map((level) => (
          <article key={level}>
            <h2>{level}</h2>
            <p>{lessons.filter((lesson) => lesson.level === level).map((lesson) => lesson.title).join(' · ')}</p>
          </article>
        ))}
      </section>
    </main>
  )
}

function CourseMapPage({ navigate, progress }: { navigate: (path: string) => void; progress: Progress }) {
  return (
    <main className="app-shell">
      <nav className="top-nav"><a href="/" onClick={(event) => { event.preventDefault(); navigate('/') }}>홈</a></nav>
      <h1>단계별 Rust 커리큘럼</h1>
      <p className="page-intro">공식 Book의 흐름을 한국어 자습서와 실습 중심으로 재구성했습니다.</p>
      <div className="lesson-list">
        {levels.map((level) => (
          <section key={level} aria-labelledby={`level-${level}`}>
            <h2 id={`level-${level}`}>{level}</h2>
            {lessons.filter((lesson) => lesson.level === level).map((lesson) => (
              <article className="lesson-card" key={lesson.id}>
                <div>
                  <p className="badge">{progress.completedLessonIds.includes(lesson.id) ? '완료됨' : '진행 전'}</p>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.summary}</p>
                  <p className="quiz-types">4지선다 · 단답형 · 코드완성형 · playground</p>
                </div>
                <a href={`/lesson/${lesson.id}`} onClick={(event) => { event.preventDefault(); navigate(`/lesson/${lesson.id}`) }}>
                  {lesson.title} 학습하기
                </a>
              </article>
            ))}
          </section>
        ))}
      </div>
    </main>
  )
}

function LessonPage({ lesson, navigate, completeQuiz }: { lesson: Lesson; navigate: (path: string) => void; completeQuiz: (lessonId: string, quizId: string) => void }) {
  const [code, setCode] = useState(lesson.playgroundCode)
  return (
    <main className="app-shell lesson-page">
      <nav className="top-nav">
        <a href="/lessons" onClick={(event) => { event.preventDefault(); navigate('/lessons') }}>커리큘럼</a>
        <a href="/" onClick={(event) => { event.preventDefault(); navigate('/') }}>홈</a>
      </nav>
      <p className="eyebrow">{lesson.level} 레슨</p>
      <h1>{lesson.title}</h1>
      <p className="page-intro">{lesson.summary}</p>
      <div className="source-links">
        <a href={lesson.officialUrl} target="_blank" rel="noreferrer">공식 Book 원문</a>
        <a href={lesson.koreanBookUrl} target="_blank" rel="noreferrer">한국어 Rust Book</a>
      </div>
      <section className="goals-card">
        <h2>학습 목표</h2>
        <ul>{lesson.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul>
      </section>
      <section className="playground-card">
        <div className="section-title-row">
          <h2>Playground</h2>
          <button onClick={() => setCode(lesson.playgroundCode)}>예제 코드로 되돌리기</button>
        </div>
        <label htmlFor="playground-code">Rust 코드 playground</label>
        <textarea id="playground-code" value={code} onChange={(event) => setCode(event.target.value)} spellCheck={false} />
        <pre aria-label="실행 미리보기">브라우저 MVP에서는 코드를 직접 실행하지 않고, 읽기·수정·퀴즈 채점용 playground로 제공합니다.</pre>
      </section>
      <section className="quiz-stack" aria-label="퀴즈">
        <h2>퀴즈</h2>
        {lesson.quizzes.map((quiz) => (
          <QuizCard key={quiz.id} lessonId={lesson.id} quiz={quiz} completeQuiz={completeQuiz} />
        ))}
      </section>
    </main>
  )
}

function QuizCard({ lessonId, quiz, completeQuiz }: { lessonId: string; quiz: Quiz; completeQuiz: (lessonId: string, quizId: string) => void }) {
  const [feedback, setFeedback] = useState<'정답' | '다시 시도' | null>(null)
  const [answer, setAnswer] = useState('')
  const label = quiz.type === 'choice' ? '4지선다' : quiz.type === 'short' ? '단답형' : '코드완성형'

  function mark(correct: boolean) {
    setFeedback(correct ? '정답' : '다시 시도')
    if (correct) completeQuiz(lessonId, quiz.id)
  }

  return (
    <article className="quiz-card" data-testid={`quiz-${quiz.id}`}>
      <p className="badge">{label}</p>
      <h3>{quiz.prompt}</h3>
      {quiz.type === 'choice' && (
        <div className="choice-grid">
          {quiz.options.map((option) => <button key={option} onClick={() => mark(option === quiz.answer)}>{option}</button>)}
        </div>
      )}
      {quiz.type === 'short' && (
        <div className="answer-row">
          <label>
            단답 입력
            <input value={answer} onChange={(event) => setAnswer(event.target.value)} />
          </label>
          <button onClick={() => mark(gradeShortAnswer(answer, quiz.answers))}>채점하기</button>
        </div>
      )}
      {quiz.type === 'code' && (
        <div className="answer-row vertical">
          <label htmlFor={`${quiz.id}-code`}>코드완성 입력</label>
          <textarea id={`${quiz.id}-code`} defaultValue={quiz.starter} onChange={(event) => setAnswer(event.target.value)} />
          <button onClick={() => mark(gradeCodeCompletion(answer, quiz.requiredTokens))}>코드 채점</button>
        </div>
      )}
      {feedback && <p className={feedback === '정답' ? 'correct' : 'retry'}>{feedback}</p>}
      <p className="explanation">{quiz.explanation}</p>
    </article>
  )
}

function App() {
  const { route, navigate } = useRoute()
  const { progress, completeQuiz } = useProgress()
  const currentLesson = useMemo(() => route.page === 'lesson' ? getLesson(route.lessonId) : undefined, [route])

  if (route.page === 'lessons') return <CourseMapPage navigate={navigate} progress={progress} />
  if (route.page === 'lesson') {
    if (!currentLesson) {
      return <main className="app-shell"><h1>레슨을 찾을 수 없습니다</h1><button onClick={() => navigate('/lessons')}>커리큘럼으로 돌아가기</button></main>
    }
    return <LessonPage lesson={currentLesson} navigate={navigate} completeQuiz={completeQuiz} />
  }
  return <HomePage navigate={navigate} progress={progress} />
}

export default App
