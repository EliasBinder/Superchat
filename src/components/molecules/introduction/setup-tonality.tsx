import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { SelectorSlider } from "@/components/ui/selector-slider";
import { getConfig, updateConfig } from "@/lib/config-mgr";
import { TONE_OF_VOICE } from "@/lib/tone-of-voice";
import { useState } from "preact/hooks";

export type SetupTonalityProps = {
  nextStep: () => void;
};

export function SetupTonality(props: SetupTonalityProps) {
  const defaultTonality: { [key: string]: string } = {};
  TONE_OF_VOICE.forEach((tone) => {
    defaultTonality[tone.id] = tone.options[1];
  });
  const [tonality, setTonality] = useState(
    getConfig()?.tonality || defaultTonality,
  );

  const saveAndNextStep = () => {
    updateConfig({
      tonality,
      initialized: true,
    });
    props.nextStep();
  };

  return (
    <div class="w-full h-full overflow-auto flex flex-col items-center justify-center p-8 gap-8">
      <h1 class="font-bold text-4xl">
        Select your <span class="text-primary">tone of voice</span>
      </h1>
      <div class="flex flex-col w-full max-w-100 mt-8 gap-16">
        <FieldSet className={"w-full"}>
          <FieldGroup className={"w-full"}>
            {TONE_OF_VOICE.map((tone, index) => (
              <>
                <Field key={tone.id}>
                  <FieldLabel htmlFor={tone.id}>{tone.name}</FieldLabel>
                  <div class="w-full mt-4">
                    <SelectorSlider
                      id={tone.id}
                      options={tone.options}
                      value={tonality[tone.id]}
                      onChange={(value) =>
                        setTonality({
                          ...tonality,
                          [tone.id]: value,
                        })
                      }
                    />
                  </div>
                </Field>
                {index < TONE_OF_VOICE.length - 1 && <FieldSeparator />}
              </>
            ))}
          </FieldGroup>
        </FieldSet>
        <div class="flex gap-8 full justify-end">
          <Button size="lg" onClick={saveAndNextStep}>
            <span class="text-lg">Finish</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
