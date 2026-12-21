type MarkProps = {
  letter: string;
};

function Mark(props: MarkProps) {
  return <span className="mark">{props.letter}</span>;
}

export default Mark;
