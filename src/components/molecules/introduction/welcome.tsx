import { ArrowRight } from "lucide-preact";
import { Button } from "../../ui/button";
import icon from "../../../assets/images/icon.png";

export type WelcomeProps = {
  nextStep: () => void;
};

export function Welcome(props: WelcomeProps) {
  return (
    <div class="w-full h-full overflow-auto flex flex-col items-center justify-center p-8 gap-21">
      <div class="flex flex-col items-center gap-8">
        <img src={icon} alt="Superchat Icon" class="w-40 h-40" />
        <span class="text-4xl font-bold">
          Welcome to <span class="text-primary">Superchat</span>
        </span>
      </div>
      <Button size="2xl" onClick={props.nextStep}>
        <span class="text-lg">Get Started</span>
        <ArrowRight size={"50"} />
      </Button>
      <span>Made with ❤️ by Elias Binder</span>
    </div>
  );
}
