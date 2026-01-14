import { useEffect, useState, useRef } from "preact/hooks";

export type SelectorSliderProps = {
  id: string;
  options: string[];
  className?: string;
  value: string;
  onChange: (value: string) => void;
};

export function SelectorSlider(props: SelectorSliderProps) {
  const [spacing, setSpacing] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(
    props.options.indexOf(props.value),
  );

  useEffect(() => {
    const index = props.options.indexOf(props.value);
    setSelectedIndex(index);
  }, [props.value, props.options]);

  useEffect(() => {
    if (props.options.length > 1) {
      setSpacing(100 / (props.options.length - 1));
    } else {
      setSpacing(0);
    }
  }, [props.options]);

  // Slider drag handlers
  const draggableRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetXRef = useRef(0);

  const onMouseDown = (e: MouseEvent) => {
    const draggable = e.currentTarget as HTMLDivElement;
    const track = trackRef.current;
    if (!track || !draggable) return;

    // Store refs and compute offset relative to draggable left
    draggableRef.current = draggable;
    // Disable CSS transition while dragging so movement is immediate
    draggable.style.transition = "none";
    offsetXRef.current = e.clientX - draggable.getBoundingClientRect().left;

    const handleMouseMove = (ev: MouseEvent) => {
      const drag = draggableRef.current;
      if (!drag) return;
      const trackRect = track.getBoundingClientRect();
      const leftPixels = ev.clientX - offsetXRef.current - trackRect.left;
      const parentWidth = trackRect.width || 1;
      let percentage = (leftPixels / parentWidth) * 100;
      percentage = Math.min(Math.max(percentage, 0), 100);
      drag.style.left = `${percentage}%`;
      ev.preventDefault();
      ev.stopPropagation();
    };

    const handleMouseUp = (ev: MouseEvent) => {
      const drag = draggableRef.current;
      if (!track) return;
      const trackRect = track.getBoundingClientRect();
      const leftPixels = ev.clientX - offsetXRef.current - trackRect.left;
      const parentWidth = trackRect.width || 1;
      let percentage = (leftPixels / parentWidth) * 100;
      percentage = Math.min(Math.max(percentage, 0), 100);

      // Determine the closest option index
      let closestIndex = 0;
      let closestDistance = Infinity;
      props.options.forEach((_, index) => {
        const optionPosition = spacing * index;
        const distance = Math.abs(percentage - optionPosition);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      // Snap to the closest option (state update & callback)
      setSelectedIndex(closestIndex);
      props.onChange(props.options[closestIndex]);

      // Animate snapping: enable transition then set left to snapped value
      if (drag) {
        // Set a smooth transition for the left property
        drag.style.transition = "left 220ms cubic-bezier(0.22, 1, 0.36, 1)";
        // Force a reflow so the browser registers the transition change
        // eslint-disable-next-line @typescript-eslint/no-unused-expressions
        drag.offsetHeight;
        drag.style.left = `${spacing * closestIndex}%`;

        // After the transition ends, remove the transition so future drags are immediate
        const onTransitionEnd = () => {
          if (drag) drag.style.transition = "";
          drag.removeEventListener("transitionend", onTransitionEnd);
        };
        drag.addEventListener("transitionend", onTransitionEnd);
      }

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);

      ev.preventDefault();
      ev.stopPropagation();
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);

    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <div
      class={
        "w-full flex flex-col gap-3 overflow-visible" + (props.className || "")
      }
    >
      <div
        ref={trackRef}
        class="bg-muted rounded-full h-2 w-full relative overflow-visible"
      >
        {/* Circle picker */}
        <div
          ref={draggableRef}
          class="absolute top-1/2 -translate-y-1/2 bg-primary rounded-full w-5 h-5 transition-left z-10 border"
          style={{
            left: `${spacing * selectedIndex}%`,
            transform: "translate(-50%, 0)",
          }}
          onMouseDown={onMouseDown}
        ></div>
        {/* Slider background */}
      </div>
      <div class="relative w-full text-foreground/50 h-4">
        {props.options.map((option, index) => {
          const left = spacing * index;
          return (
            <span
              key={index}
              class={`absolute top-0 ${index === 0 ? "translate-x-0" : index === props.options.length - 1 ? "-translate-x-full" : "-translate-x-1/2"} text-sm select-none text-foreground/50`}
              style={{ left: `${left}%` }}
            >
              {option}
            </span>
          );
        })}
      </div>
    </div>
  );
}
