import { ComponentChildren } from "preact";
import { IconButton } from "../ui/control-button";
import { Settings } from "lucide-preact";

export type ChatsScreenProps = {
  setControls: (controls: ComponentChildren) => void;
};

export function ChatsScreen(props: ChatsScreenProps) {
  props.setControls(
    <IconButton onClick={() => {}}>
      <Settings size={14} />
    </IconButton>,
  );

  return <span>Chats Screen</span>;
}
