import Button from "@/_components/atoms/Button.js";
import Card from "@/_components/atoms/Card.js";
import Input from "@/_components/atoms/Input.js";
import Callout from "@/_components/molecules/Callout.js";

type AuthCardProps = {
  action: string;
  email: string;
  password: string;
  flash: string;
  waiting: boolean;
  switchHref: string;
  switchText: string;
  switchAction: string;
  onEmail: (event: any) => void;
  onPassword: (event: any) => void;
  onSubmit: () => void;
};

function AuthCard(props: AuthCardProps) {
  return (
    <Card className="auth-card">
      <Input label="Email" value={props.email} placeholder="you@study.local" oninput={props.onEmail} />
      <Input
        label="Password"
        type="password"
        value={props.password}
        placeholder="a quiet password"
        oninput={props.onPassword}
      />
      <Button onclick={props.onSubmit} disabled={props.waiting}>
        {props.waiting ? "Please wait" : props.action}
      </Button>
      <ura-if cond={!!props.flash}>
        <Callout>{props.flash}</Callout>
      </ura-if>
      <p className="auth-switch">
        {props.switchText} <a href={props.switchHref}>{props.switchAction}</a>
      </p>
    </Card>
  );
}

export default AuthCard;
