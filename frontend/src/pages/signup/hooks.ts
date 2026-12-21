import { State, navigate } from "ura";
import { useMutation } from "@/services/query.js";
import api from "@/services/api.js";
import { setToken } from "@/services/session.js";
import type { Token } from "@/services/types.js";

export function useSignup() {
  const signup = useMutation<Token, { email: string; password: string }>((vars) =>
    api.post("/api/auth/signup", vars),
  );
  const [email, setEmail] = State("");
  const [password, setPassword] = State("");
  const [flash, setFlash] = State("");

  const submit = async () => {
    setFlash("");
    try {
      const got = await signup.mutate({ email: email(), password: password() });
      setToken(got.access_token);
      navigate("/chat");
    } catch (error) {
      setFlash(error instanceof Error ? error.message : "could not create the account");
    }
  };

  return {
    email: email(),
    password: password(),
    flash: flash(),
    waiting: signup.loading,
    onEmail: (event: any) => setEmail(event.target.value),
    onPassword: (event: any) => setPassword(event.target.value),
    submit,
  };
}
