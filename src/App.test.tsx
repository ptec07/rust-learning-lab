import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, beforeEach } from 'vitest'

import App from './App'
import { lessons } from './content/lessons'
import { gradeCodeCompletion, normalizeAnswer } from './features/quiz/quiz'

beforeEach(() => {
  localStorage.clear()
  window.history.pushState({}, '', '/')
})

describe('Rust 학습 웹앱', () => {
  it('한국어 홈에서 초급부터 심화까지 단계와 공식 출처를 보여준다', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /Rust 러닝 랩/i })).toBeInTheDocument()
    expect(screen.getByText(/초보에서 심화과정까지/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Rust 공식 문서/i })).toHaveAttribute(
      'href',
      'https://doc.rust-lang.org/stable/',
    )
    expect(screen.getByRole('link', { name: /한국어 Rust Book/i })).toHaveAttribute(
      'href',
      'https://github.com/karais89/rust-the-book',
    )
    expect(screen.getByText('초급')).toBeInTheDocument()
    expect(screen.getByText('중급')).toBeInTheDocument()
    expect(screen.getByText('심화')).toBeInTheDocument()
  })

  it('코스맵에서 모든 단계별 레슨과 퀴즈 유형을 탐색할 수 있다', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('link', { name: /단계별 커리큘럼 보기/i }))

    expect(screen.getByRole('heading', { name: /단계별 Rust 커리큘럼/i })).toBeInTheDocument()
    for (const lesson of lessons) {
      expect(screen.getByRole('link', { name: `${lesson.title} 학습하기` })).toBeInTheDocument()
    }
    expect(screen.getAllByText(/4지선다/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/단답형/).length).toBeGreaterThan(0)
    expect(screen.getAllByText(/코드완성형/).length).toBeGreaterThan(0)
  })

  it('레슨 페이지에서 한국어 설명, 원문 링크, playground, 세 가지 퀴즈를 제공한다', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, '', '/lesson/ownership-borrowing')
    render(<App />)

    expect(screen.getByRole('heading', { name: /소유권과 빌림/i })).toBeInTheDocument()
    expect(screen.getByText(/소유권은 Rust가 가비지 컬렉터 없이 메모리를 안전하게 관리하는 규칙/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /공식 Book 원문/i })).toHaveAttribute('href', expect.stringContaining('ch04'))
    expect((screen.getByRole('textbox', { name: /Rust 코드 playground/i }) as HTMLTextAreaElement).value).toContain('fn main')

    const choiceQuiz = screen.getByTestId('quiz-ownership-borrowing-choice')
    await user.click(within(choiceQuiz).getByRole('button', { name: /값의 소유자가 스코프를 벗어나면 drop 된다/i }))
    expect(within(choiceQuiz).getByText('정답')).toBeInTheDocument()

    const shortQuiz = screen.getByTestId('quiz-ownership-borrowing-short')
    fireEvent.change(within(shortQuiz).getByLabelText(/단답 입력/i), { target: { value: 'borrow' } })
    await user.click(within(shortQuiz).getByRole('button', { name: /채점하기/i }))
    expect(within(shortQuiz).getByText('정답')).toBeInTheDocument()

    const codeQuiz = screen.getByTestId('quiz-ownership-borrowing-code')
    const editor = within(codeQuiz).getByLabelText(/코드완성 입력/i)
    fireEvent.change(editor, { target: { value: '&name' } })
    await user.click(within(codeQuiz).getByRole('button', { name: /코드 채점/i }))
    expect(within(codeQuiz).getByText('정답')).toBeInTheDocument()
    expect(localStorage.getItem('rust-learning-lab-progress')).toContain('ownership-borrowing')
  })

  it('playground 예제를 수정하고 초기화할 수 있다', async () => {
    const user = userEvent.setup()
    window.history.pushState({}, '', '/lesson/error-handling')
    render(<App />)

    const editor = screen.getByRole('textbox', { name: /Rust 코드 playground/i })
    fireEvent.change(editor, { target: { value: 'fn main() { println!("안녕 Rust"); }' } })
    expect(editor).toHaveValue('fn main() { println!("안녕 Rust"); }')

    await user.click(screen.getByRole('button', { name: /예제 코드로 되돌리기/i }))
    expect((editor as HTMLTextAreaElement).value).toContain('Result')
  })
})

describe('퀴즈 채점 헬퍼', () => {
  it('단답형 답안을 대소문자와 공백에 상관없이 정규화한다', () => {
    expect(normalizeAnswer('  Borrow  ')).toBe('borrow')
  })

  it('코드완성형은 주석에만 있는 토큰을 정답으로 보지 않는다', () => {
    expect(gradeCodeCompletion('// &name', ['&name'])).toBe(false)
    expect(gradeCodeCompletion('print_borrowed(&name);', ['&name'])).toBe(true)
  })
})
