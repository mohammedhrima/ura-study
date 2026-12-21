import { buttonClass, type ButtonSize, type ButtonVariant } from "./buttonClass.js";

type ButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  type?: string;
  disabled?: boolean;
  onclick?: (event: Event) => void;
};

function Button(props: ButtonProps, children: unknown) {
  return (
    <button
      type={props.type || "button"}
      className={buttonClass(props.variant, props.size, props.className)}
      disabled={props.disabled}
      onclick={props.onclick}
    >
      {children}
    </button>
  );
}

export default Button;
