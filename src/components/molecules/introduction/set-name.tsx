import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getConfig, updateConfig } from "@/lib/config-mgr";
import { useState } from "preact/hooks";

export type SetNameProps = {
  nextStep: () => void;
};

export function SetName(props: SetNameProps) {
  const [name, setName] = useState(getConfig()?.name || "");

  const saveAndNextStep = () => {
    updateConfig({ name });
    props.nextStep();
  };

  return (
    <div class="w-full h-full overflow-auto flex flex-col items-center justify-center p-8 gap-8">
      <h1 class="font-bold text-4xl">
        <span class="text-primary">Who</span> are you?
      </h1>
      <div class="flex flex-col w-75 mt-8">
        <Input
          id="name"
          autoComplete="off"
          placeholder="Max Mustermann"
          className="w-full text-lg! h-auto text-center"
          value={name}
          onInput={(e) => setName((e.target as HTMLInputElement).value)}
        />
      </div>
      <div class="flex gap-8 w-75 justify-between">
        <Button size="lg" onClick={props.nextStep} variant={"secondary"}>
          <span class="text-lg">Skip</span>
        </Button>
        <Button
          size="lg"
          onClick={saveAndNextStep}
          disabled={name.length === 0}
        >
          <span class="text-lg">Next</span>
        </Button>
      </div>
    </div>
  );
}
