export type Level = '초급' | '중급' | '심화'

export type Quiz =
  | {
      id: string
      type: 'choice'
      prompt: string
      options: string[]
      answer: string
      explanation: string
    }
  | {
      id: string
      type: 'short'
      prompt: string
      answers: string[]
      explanation: string
    }
  | {
      id: string
      type: 'code'
      prompt: string
      starter: string
      requiredTokens: string[]
      explanation: string
    }

export interface Lesson {
  id: string
  level: Level
  title: string
  summary: string
  goals: string[]
  officialUrl: string
  koreanBookUrl: string
  playgroundCode: string
  quizzes: Quiz[]
}

export const lessons: Lesson[] = [
  {
    id: 'hello-cargo',
    level: '초급',
    title: 'Hello Rust와 Cargo',
    summary: 'Rust 설치 흐름, main 함수, println! 매크로, Cargo 프로젝트 구조를 익힙니다.',
    goals: ['fn main 구조 읽기', 'println! 매크로 사용', 'cargo run/build/test의 역할 구분'],
    officialUrl: 'https://doc.rust-lang.org/stable/book/ch01-00-getting-started.html',
    koreanBookUrl: 'https://github.com/karais89/rust-the-book/tree/main/chapter01',
    playgroundCode: 'fn main() {\n    println!("안녕, Rust!");\n}\n',
    quizzes: [
      {
        id: 'hello-cargo-choice',
        type: 'choice',
        prompt: 'Cargo가 기본으로 제공하는 기능은 무엇인가요?',
        options: ['패키지 생성과 빌드 실행', '브라우저 렌더링', '데이터베이스 마이그레이션', 'CSS 번들링'],
        answer: '패키지 생성과 빌드 실행',
        explanation: 'Cargo는 Rust의 빌드 시스템이자 패키지 매니저입니다.',
      },
      {
        id: 'hello-cargo-short',
        type: 'short',
        prompt: 'Rust 프로그램의 기본 진입점 함수 이름은?',
        answers: ['main'],
        explanation: 'fn main()이 실행 시작점입니다.',
      },
      {
        id: 'hello-cargo-code',
        type: 'code',
        prompt: 'println!으로 “Rust 시작”을 출력하도록 빈칸을 채우세요.',
        starter: 'println!("Rust 시작");',
        requiredTokens: ['println!'],
        explanation: 'println!은 표준 출력에 한 줄을 출력하는 매크로입니다.',
      },
    ],
  },
  {
    id: 'ownership-borrowing',
    level: '초급',
    title: '소유권과 빌림',
    summary: '소유권은 Rust가 가비지 컬렉터 없이 메모리를 안전하게 관리하는 규칙입니다. 이동, 빌림, 참조의 감각을 잡습니다.',
    goals: ['소유자와 스코프 설명', '불변 참조와 가변 참조 구분', 'move 뒤 사용 불가 상황 이해'],
    officialUrl: 'https://doc.rust-lang.org/stable/book/ch04-00-understanding-ownership.html',
    koreanBookUrl: 'https://github.com/karais89/rust-the-book/tree/main/chapter04',
    playgroundCode:
      'fn print_borrowed(name: &String) {\n    println!("빌린 값: {}", name);\n}\n\nfn main() {\n    let name = String::from("Ferris");\n    print_borrowed(&name);\n    println!("아직 소유 중: {}", name);\n}\n',
    quizzes: [
      {
        id: 'ownership-borrowing-choice',
        type: 'choice',
        prompt: '소유권 규칙으로 옳은 설명은?',
        options: ['값의 소유자가 스코프를 벗어나면 drop 된다', '모든 값은 항상 여러 소유자를 가진다', '참조는 항상 소유권을 이동한다', 'String은 Copy 타입이다'],
        answer: '값의 소유자가 스코프를 벗어나면 drop 된다',
        explanation: '각 값은 하나의 소유자를 가지며 소유자가 스코프를 벗어나면 값이 정리됩니다.',
      },
      {
        id: 'ownership-borrowing-short',
        type: 'short',
        prompt: '소유권을 넘기지 않고 참조로 잠시 빌리는 개념을 영어로 쓰세요.',
        answers: ['borrow', 'borrowing'],
        explanation: 'borrow/borrowing은 참조를 통해 값을 빌리는 개념입니다.',
      },
      {
        id: 'ownership-borrowing-code',
        type: 'code',
        prompt: 'print_borrowed 함수에 name을 빌려주려면 어떤 인자를 넘겨야 할까요?',
        starter: 'print_borrowed(/* 여기를 채우세요 */);',
        requiredTokens: ['&name'],
        explanation: '&name은 name의 불변 참조를 만들어 소유권을 유지합니다.',
      },
    ],
  },
  {
    id: 'structs-enums-patterns',
    level: '중급',
    title: '구조체, 열거형, 패턴 매칭',
    summary: '데이터를 구조화하고 enum과 match로 상태를 안전하게 분기합니다.',
    goals: ['struct 필드 설계', 'enum variant 모델링', 'match의 모든 경우 처리 이해'],
    officialUrl: 'https://doc.rust-lang.org/stable/book/ch06-00-enums.html',
    koreanBookUrl: 'https://github.com/karais89/rust-the-book/tree/main/chapter06',
    playgroundCode:
      'enum ParkingState {\n    Open(u32),\n    Full,\n}\n\nfn label(state: ParkingState) -> String {\n    match state {\n        ParkingState::Open(count) => format!("{}면 가능", count),\n        ParkingState::Full => String::from("만차"),\n    }\n}\n\nfn main() {\n    println!("{}", label(ParkingState::Open(12)));\n}\n',
    quizzes: [
      { id: 'structs-enums-patterns-choice', type: 'choice', prompt: 'match의 장점은?', options: ['모든 경우 처리를 컴파일러가 점검한다', '항상 런타임 타입 검사를 한다', '소유권 검사를 끈다', '힙 할당을 강제한다'], answer: '모든 경우 처리를 컴파일러가 점검한다', explanation: 'enum match는 빠진 variant를 컴파일 단계에서 잡는 데 도움을 줍니다.' },
      { id: 'structs-enums-patterns-short', type: 'short', prompt: '여러 variant 중 하나를 표현하는 Rust 키워드는?', answers: ['enum'], explanation: 'enum은 합 타입을 표현합니다.' },
      { id: 'structs-enums-patterns-code', type: 'code', prompt: 'ParkingState::Full 분기를 match에 추가하세요.', starter: 'ParkingState::Full => String::from("만차"),', requiredTokens: ['ParkingState::Full', 'String::from'], explanation: '각 variant를 명시적으로 처리하면 상태 모델이 분명해집니다.' },
    ],
  },
  {
    id: 'error-handling',
    level: '중급',
    title: 'Result와 에러 처리',
    summary: 'panic! 대신 Result<T, E>, ?, match로 실패 가능성을 타입에 드러냅니다.',
    goals: ['Result<T, E> 읽기', '? 연산자 역할 이해', '복구 가능한 오류와 불가능한 오류 구분'],
    officialUrl: 'https://doc.rust-lang.org/stable/book/ch09-00-error-handling.html',
    koreanBookUrl: 'https://github.com/karais89/rust-the-book/tree/main/chapter09',
    playgroundCode:
      'fn parse_count(input: &str) -> Result<i32, std::num::ParseIntError> {\n    let count = input.parse::<i32>()?;\n    Ok(count)\n}\n\nfn main() {\n    match parse_count("42") {\n        Ok(value) => println!("{}", value),\n        Err(error) => println!("오류: {}", error),\n    }\n}\n',
    quizzes: [
      { id: 'error-handling-choice', type: 'choice', prompt: '복구 가능한 오류를 표현할 때 주로 쓰는 타입은?', options: ['Result<T, E>', 'loop', 'Box<str>', 'unsafe'], answer: 'Result<T, E>', explanation: 'Result는 성공 Ok와 실패 Err를 타입으로 표현합니다.' },
      { id: 'error-handling-short', type: 'short', prompt: '성공 값을 감싸는 Result variant는?', answers: ['ok'], explanation: 'Ok(value)는 성공 결과입니다.' },
      { id: 'error-handling-code', type: 'code', prompt: 'parse 실패를 호출자에게 전파하는 연산자를 입력하세요.', starter: 'let count = input.parse::<i32>()/* ? */;', requiredTokens: ['?'], explanation: '?는 Err를 조기 반환하고 Ok 값을 꺼냅니다.' },
    ],
  },
  {
    id: 'traits-generics-lifetimes',
    level: '심화',
    title: '제네릭, 트레이트, 라이프타임',
    summary: '중복을 줄이는 제네릭, 행위를 추상화하는 trait, 참조 유효성을 설명하는 lifetime을 연결합니다.',
    goals: ['trait bound 읽기', 'generic 함수 작성', 'lifetime 표기가 필요한 상황 파악'],
    officialUrl: 'https://doc.rust-lang.org/stable/book/ch10-00-generics.html',
    koreanBookUrl: 'https://github.com/karais89/rust-the-book/tree/main/chapter10',
    playgroundCode:
      'fn longest<\'a>(left: &\'a str, right: &\'a str) -> &\'a str {\n    if left.len() >= right.len() { left } else { right }\n}\n\nfn main() {\n    println!("{}", longest("rust", "ownership"));\n}\n',
    quizzes: [
      { id: 'traits-generics-lifetimes-choice', type: 'choice', prompt: 'trait bound가 하는 일은?', options: ['제네릭 타입이 제공해야 할 행위를 제한한다', '모든 타입을 문자열로 바꾼다', '라이프타임 검사를 제거한다', '컴파일러 최적화를 끈다'], answer: '제네릭 타입이 제공해야 할 행위를 제한한다', explanation: 'trait bound는 T: Display처럼 타입에 필요한 기능을 선언합니다.' },
      { id: 'traits-generics-lifetimes-short', type: 'short', prompt: '참조가 유효한 범위를 설명하는 Rust 개념은?', answers: ['lifetime', '라이프타임'], explanation: 'lifetime은 참조의 유효 기간을 컴파일러가 비교할 수 있게 돕습니다.' },
      { id: 'traits-generics-lifetimes-code', type: 'code', prompt: '두 입력 참조와 반환 참조가 같은 lifetime을 공유하도록 표기하세요.', starter: "fn longest<'a>(left: &'a str, right: &'a str) -> &'a str", requiredTokens: ["<'a>", "&'a str"], explanation: "'a는 반환 참조가 입력 참조보다 오래 살 수 없음을 나타냅니다." },
    ],
  },
  {
    id: 'concurrency-unsafe',
    level: '심화',
    title: '동시성과 unsafe 입문',
    summary: 'Send/Sync, 스레드, 채널, Mutex, 그리고 unsafe가 필요한 경계를 안전하게 구분합니다.',
    goals: ['thread::spawn 흐름 이해', 'Mutex로 공유 상태 보호', 'unsafe는 안전 추상화 뒤로 숨긴다는 원칙 이해'],
    officialUrl: 'https://doc.rust-lang.org/stable/book/ch16-00-concurrency.html',
    koreanBookUrl: 'https://github.com/karais89/rust-the-book/tree/main/chapter11',
    playgroundCode:
      'use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::clone(&counter);\n    let handle = thread::spawn(move || {\n        *shared.lock().unwrap() += 1;\n    });\n    handle.join().unwrap();\n    println!("{}", counter.lock().unwrap());\n}\n',
    quizzes: [
      { id: 'concurrency-unsafe-choice', type: 'choice', prompt: '여러 스레드에서 소유권을 공유할 때 자주 쓰는 조합은?', options: ['Arc<Mutex<T>>', 'String<Vec<T>>', 'Option<Result>', 'unsafe fn main'], answer: 'Arc<Mutex<T>>', explanation: 'Arc는 참조 카운팅 공유, Mutex는 상호 배제를 제공합니다.' },
      { id: 'concurrency-unsafe-short', type: 'short', prompt: 'Rust에서 컴파일러가 보장하지 못하는 일부 규칙을 개발자가 지키겠다고 표시하는 키워드는?', answers: ['unsafe'], explanation: 'unsafe는 원시 포인터 역참조 등 특별한 작업에 필요합니다.' },
      { id: 'concurrency-unsafe-code', type: 'code', prompt: '스레드가 끝날 때까지 기다리는 호출을 완성하세요.', starter: 'handle.join().unwrap();', requiredTokens: ['join()', 'unwrap()'], explanation: 'join은 스레드 종료를 기다리고 unwrap은 Result를 꺼냅니다.' },
    ],
  },
]

export const levels: Level[] = ['초급', '중급', '심화']

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((lesson) => lesson.id === id)
}
