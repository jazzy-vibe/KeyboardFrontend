import "./Key.css";

function Key({
  code,
  value,
  onClick,
  active = false
}) {

  const wideKeys = [
    "CapsLock",
    "Backspace",
    "Enter",
    "Tab",
    "Space"
  ];

  const className = `key${active ? " active" : ""}${wideKeys.includes(code) ? " key-wide" : ""}`;

  return (
    <button
      className={className}
      onClick={() => onClick(value)}
    >
      {value}
    </button>
  );
}

export default Key;