interface DemoProps {
  test: string;
}

export function Demo({ test }: DemoProps) {
  const handleClick = () => {
    console.log("hello", '"World"', false, false, "test");
  };

  return (
    <button type="button" className="demo" onClick={handleClick}>
      hehe {test}
    </button>
  );
}
