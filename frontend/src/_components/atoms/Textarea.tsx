type TextareaProps = {
  value?: string;
  placeholder?: string;
  rows?: number;
  oninput?: (event: any) => void;
  onkeydown?: (event: KeyboardEvent) => void;
};

function Textarea(props: TextareaProps) {
  return (
    <textarea
      className="field field-area"
      value={props.value}
      placeholder={props.placeholder}
      rows={props.rows || 1}
      oninput={props.oninput}
      onkeydown={props.onkeydown}
    />
  );
}

export default Textarea;
