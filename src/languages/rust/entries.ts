import type { CheatsheetEntry } from '../../common/types/language'

export const entries: CheatsheetEntry[] = [
  {
    topic: 'Variables and Data Types',
    explanation: 'Bindings are immutable by default. Add mut to allow reassignment. Programs start in main().',
    code: `fn main() {
    let name: &str = "Ada";
    let mut age: i32 = 30;
    let active: bool = true;
    age += 1;
    println!("{} {} {}", name, age, active);
}`,
  },
  {
    topic: 'Control Flow',
    explanation: 'Use if/else for boolean conditions and for loops to iterate over arrays or ranges.',
    code: `fn main() {
    for score in [45, 80, 92] {
        if score >= 60 {
            println!("Pass");
        } else {
            println!("Try again");
        }
    }
}`,
  },
  {
    topic: 'Functions',
    explanation: 'Declare parameter types and the return type. A final expression without a semicolon supplies the return value.',
    code: `fn greet(name: &str) -> String {
    format!("Hello, {}", name)
}

fn main() {
    println!("{}", greet("Ada"));
}`,
  },
]
