interface DemoProps {
  test: string;
}

export function Demo({ test }: DemoProps) {
  function HelloWorld({
    greeting = "hello",
    greeted = '"World"',
    silent = false,
    hihi = false,
    abc = "test",
  }) {
    console.log(greeting, greeted, silent, hihi, abc);
  }

  return (
    <button type="button" className="demo" onClick={() => HelloWorld}>
      hehe {test}
    </button>
  );
}
