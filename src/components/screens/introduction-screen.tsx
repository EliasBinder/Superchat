import { useState } from "preact/hooks";
import { Welcome } from "../molecules/introduction/welcome";
import { SetName } from "../molecules/introduction/set-name";
import { SetupModels } from "../molecules/introduction/setup-models";
import { SetupTonality } from "../molecules/introduction/setup-tonality";

export type IntroductionScreenProps = {
  onFinish: () => void;
};

export function IntroductionScreen(props: IntroductionScreenProps) {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    setStep((prev) => prev + 1);
  };

  if (step === 0) {
    return <Welcome nextStep={nextStep} />;
  } else if (step === 1) {
    return <SetName nextStep={nextStep} />;
  } else if (step === 2) {
    return <SetupModels nextStep={nextStep} />;
  } else if (step === 3) {
    return <SetupTonality nextStep={props.onFinish} />;
  }
}
