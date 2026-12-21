import { buttonClass, type ButtonSize, type ButtonVariant } from "./buttonClass.js";

type ButtonLinkProps = {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

function ButtonLink(props: ButtonLinkProps, children: unknown) {
  return (
    <a className={buttonClass(props.variant, props.size, props.className)} href={props.href}>
      {children}
    </a>
  );
}

export default ButtonLink;
