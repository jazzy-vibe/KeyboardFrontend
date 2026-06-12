import "./Keyboard.css";
import Key from "./Key";

function Keyboard({
  layout,
  onKeyPress,
  pressedKeys,
  capsLock,
  shiftPressed,
  onCapsLockToggle,
  onShiftToggle
}) {
  return (
    <div className="
      keyboard
    ">
      <div className="keyboard-status">
        <span className={capsLock ? "status-on" : "status-off"}>
          Caps Lock
        </span>
        <span className={shiftPressed ? "status-on" : "status-off"}>
          Shift
        </span>
      </div>
      {layout.rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          className="
              keyboard-row
            "
        >
          {row.map((keyData) => {
            const handleKeyClick = () => {
              if (keyData.code === "CapsLock") {
                onCapsLockToggle();
              } else {
                const useShift = shiftPressed !== capsLock;
                const character = useShift && layout.keys?.[keyData.code]?.shift
                  ? layout.keys[keyData.code].shift
                  : layout.keys?.[keyData.code]?.normal || keyData.label;
                onKeyPress(character);
              }
            };
            return (
              <Key
                key={keyData.code}
                code={keyData.code}
                value={keyData.label}
                active={pressedKeys.has(keyData.code)}
                onClick={handleKeyClick}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default Keyboard;