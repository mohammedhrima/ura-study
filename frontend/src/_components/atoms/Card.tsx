import { cx } from "./cx.js";

type CardProps = {
  className?: string;
};

function Card(props: CardProps, children: unknown) {
  return <section className={cx("card", props.className)}>{children}</section>;
}

export default Card;
