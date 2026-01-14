import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getConfig, updateConfig } from "@/lib/config-mgr";
import { MODELS } from "@/lib/models";
import { useState } from "preact/hooks";

export type SetupModelsProps = {
  nextStep: () => void;
};

export function SetupModels(props: SetupModelsProps) {
  const [apiKeys, setApiKeys] = useState<{ [key: string]: string }>(
    getConfig()?.api_keys || {},
  );

  const saveAndNextStep = () => {
    updateConfig({
      api_keys: apiKeys,
    });
    props.nextStep();
  };

  return (
    <div class="w-full h-full overflow-auto flex flex-col items-center justify-center p-8 gap-8">
      <h1 class="font-bold text-4xl">
        Setup your <span class="text-primary">models</span>
      </h1>
      <div class="flex flex-col w-full max-w-100 mt-8 gap-16">
        <FieldSet className={"w-full"}>
          <FieldGroup className={"w-full"}>
            {MODELS.map((model, index) => (
              <>
                <div class="flex gap-8 items-center">
                  <div class="w-12 h-12">
                    <img
                      src={model.image}
                      alt={model.name}
                      class="w-full h-full object-contain"
                    />
                  </div>
                  <Field class={"w-full"}>
                    <FieldLabel htmlFor={model.id}>{model.name}</FieldLabel>
                    <Input
                      id={model.id}
                      placeholder={`${model.name} API Key`}
                      value={apiKeys[model.id] || ""}
                      onInput={(e) =>
                        setApiKeys({
                          ...apiKeys,
                          [model.id]: (e.target as HTMLInputElement).value,
                        })
                      }
                    />
                  </Field>
                </div>
                {index < MODELS.length - 1 && <FieldSeparator />}
              </>
            ))}
          </FieldGroup>
        </FieldSet>
        <div class="flex gap-8 full justify-between">
          <Button size="lg" onClick={props.nextStep} variant={"secondary"}>
            <span class="text-lg">Skip</span>
          </Button>
          <Button
            size="lg"
            onClick={saveAndNextStep}
            disabled={Object.keys(apiKeys).length === 0}
          >
            <span class="text-lg">Next</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
