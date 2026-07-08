export type RcheckExample = {
  id: string;
  title: string;
  summary: string;
  source: string;
  command: string;
  expected: "pass" | "fail";
  diagnostic?: string;
};

export const RCHECK_EXAMPLES: RcheckExample[] = [
  {
    id: "minimal",
    title: "Minimal typed project",
    summary: "A clean project under src/ with PEP 484 annotations — should pass.",
    source: `def greet(name: str) -> str:
    _ = name
    return "hello"`,
    command: "rcheck check testdata/fixtures/minimal_project",
    expected: "pass",
  },
  {
    id: "arg-type",
    title: "Argument type mismatch",
    summary: "Passing a str where int is expected — demonstrates arg-type.",
    source: `def add(x: int, y: int) -> int:
    return x + y

def bad() -> int:
    return add("a", 1)`,
    command: "rcheck check testdata/fixtures/arg_type",
    expected: "fail",
    diagnostic: "arg-type",
  },
  {
    id: "syntax-error",
    title: "Syntax error",
    summary: "Invalid Python syntax is caught at parse time.",
    source: `def broken( -> int:
    return 1`,
    command: "rcheck check testdata/fixtures/syntax_error/broken.py",
    expected: "fail",
    diagnostic: "syntax-error",
  },
];

export function getExampleById(id: string): RcheckExample | undefined {
  return RCHECK_EXAMPLES.find((e) => e.id === id);
}
