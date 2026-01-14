import { Minus, Square, X } from "lucide-preact";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { IconButton } from "../ui/control-button";
import { ComponentChildren } from "preact";

export type WindowControlsProps = {
  alignment: "left" | "right";
  children?: ComponentChildren;
};

export function WindowControls(props: WindowControlsProps) {
  return (
    <div
      class={`w-full flex items-center px-4 py-2 border-b bg-foreground/5 gap-4 ${props.alignment === "right" ? "flex-row" : "flex-row-reverse"} rounded-tr-2xl rounded-tl-2xl`}
      data-tauri-drag-region
    >
      <div class="flex-1 flex gap-4 items-center" data-tauri-drag-region>
        <span class="text-base font-bold" data-tauri-drag-region>
          Superchat
        </span>
        <div class="flex-1" data-tauri-drag-region></div>
        {props.children}
      </div>
      <div
        class={`flex gap-1 items-center ${props.alignment === "right" ? "flex-row" : "flex-row-reverse"}`}
      >
        {/* Minimize Button */}
        <IconButton
          onClick={() => {
            const appWindow = getCurrentWindow();
            appWindow.minimize();
          }}
        >
          <Minus size={14} />
        </IconButton>

        {/* Maximize Button */}
        <IconButton
          onClick={() => {
            const appWindow = getCurrentWindow();
            appWindow.maximize();
          }}
        >
          <Square size={14} />
        </IconButton>

        {/* Close Button */}
        <IconButton
          onClick={() => {
            const appWindow = getCurrentWindow();
            appWindow.close();
          }}
        >
          <X size={20} />
        </IconButton>
      </div>
    </div>
  );
}
