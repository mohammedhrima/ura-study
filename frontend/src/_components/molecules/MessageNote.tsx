type MessageNoteProps = {
  who: string;
  text: string;
  mine?: boolean;
  wait?: boolean;
};

function MessageNote(props: MessageNoteProps) {
  const kind = props.mine ? "note mine" : props.wait ? "note wait" : "note";
  return (
    <article className={kind}>
      <p className="who-said">{props.who}</p>
      <p>{props.text}</p>
    </article>
  );
}

export default MessageNote;
