type InputProps = {
  label?: string;
  type?: string;
  value?: string;
  placeholder?: string;
  oninput?: (event: any) => void;
};

function Input(props: InputProps) {
  const box = (
    <input
      className="field"
      type={props.type || "text"}
      value={props.value}
      placeholder={props.placeholder}
      oninput={props.oninput}
    />
  );
  if (!props.label) return box;
  return (
    <label className="form-field">
      <span>{props.label}</span>
      {box}
    </label>
  );
}

export default Input;
