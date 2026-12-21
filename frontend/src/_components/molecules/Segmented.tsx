type Option = { value: string; label: string };

type SegmentedProps = {
  value: string;
  options: Option[];
  onChange: (value: string) => void;
};

function Segmented(props: SegmentedProps) {
  return (
    <div className="seg">
      <ura-loop on={props.options} by="value">
        {(opt: Option) => (
          <button
            type="button"
            className={props.value === opt.value ? "seg-item on" : "seg-item"}
            onclick={() => props.onChange(opt.value)}
          >
            {opt.label}
          </button>
        )}
      </ura-loop>
    </div>
  );
}

export default Segmented;
