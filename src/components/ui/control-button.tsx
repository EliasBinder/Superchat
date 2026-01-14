export type IconButtonProps = {
  children: preact.ComponentChildren;
  onClick: () => void;
};

export function IconButton(props: IconButtonProps) {
  return (
    <button
      class={
        "w-7 h-7 flex items-center justify-center rounded-full hover:bg-accent transition-colors"
      }
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
}
