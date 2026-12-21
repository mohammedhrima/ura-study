import Button from "@/_components/atoms/Button.js";
import Textarea from "@/_components/atoms/Textarea.js";

type ComposerProps = {
  value: string;
  placeholder: string;
  waiting?: boolean;
  oninput: (event: any) => void;
  onkeydown?: (event: KeyboardEvent) => void;
  onsubmit: (event: Event) => void;
};

function Composer(props: ComposerProps) {
  return (
    <form className="composer" onsubmit={props.onsubmit}>
      <Textarea
        value={props.value}
        placeholder={props.placeholder}
        oninput={props.oninput}
        onkeydown={props.onkeydown}
      />
      <Button type="submit" disabled={props.waiting}>
        {props.waiting ? "Wait" : "Send"}
      </Button>
    </form>
  );
}

export default Composer;
