import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Keyboard from "../components/Keyboard";
import LayoutSelector from "../components/LayoutSelector";
import qwerty from "../layouts/qwerty";
import dvorak from "../layouts/dvorak";
import custom from "../layouts/custom";

const layouts = {
    qwerty,
    dvorak,
    custom
};

function Dashboard() {
    const [shiftPressed, setShiftPressed] = useState(false);
    const [capsLock, setCapsLock] = useState(false);
    const [text, setText] = useState("");
    const [pressedKeys, setPressedKeys] = useState(new Set());
    const [selectedLayout, setSelectedLayout] = useState(localStorage.getItem("selectedLayout") || "qwerty");

    useEffect(() => {
        localStorage.setItem("selectedLayout", selectedLayout);
    }, [selectedLayout]);

    useEffect(() => {
        function handleKeyDown(e) {
            setPressedKeys(prev => {
                const next = new Set(prev);
                next.add(e.code);
                return next;
            });

            if (e.code === "CapsLock") {
                setCapsLock(prev => !prev);
                return;
            }

            if (e.code === "Backspace") {
                setText(prev => prev.slice(0, -1));
                return;
            }

            if (e.code === "Enter") {
                setText(prev => prev + "\n");
                return;
            }

            if (e.code === "Tab") {
                e.preventDefault();
                setText(prev => prev + "\t");
                return;
            }

            if (e.code === "Space") {
                e.preventDefault();
                setText(prev => prev + " ");
                return;
            }

            if (
                e.code === "ShiftLeft" || e.code === "ShiftRight"
            ) {
                setShiftPressed(true);
            }
            const layout = layouts[selectedLayout];
            const keyConfig = layout.keys?.[e.code];

            if (!keyConfig) {
                return;
            }
            const useShift = e.shiftKey !== capsLock;
            const character = useShift ? keyConfig.shift : keyConfig.normal;
            setText(prev => prev + character);
        }

        function handleKeyUp(e) {
            setPressedKeys(prev => {
                const next = new Set(prev);
                next.delete(e.code);
                return next;
            });

            if (
                e.code === "ShiftLeft" || e.code === "ShiftRight"
            ) {
                setShiftPressed(false);
            }
        }
        window.addEventListener(
            "keydown",
            handleKeyDown
        );
        window.addEventListener(
            "keyup",
            handleKeyUp
        );
        return () => {
            window.removeEventListener(
                "keydown",
                handleKeyDown
            );
            window.removeEventListener(
                "keyup",
                handleKeyUp
            );
        };
    }, [selectedLayout]);

    function handleKeyPress(key) {
        setText(prev => prev + key);
    }
    return (
        <div className="dashboard">
            <Navbar
                onClearText={() => setText("")}
            />
            <div className="
    dashboard-content
  ">
                <LayoutSelector
                    selectedLayout={
                        selectedLayout
                    }
                    setSelectedLayout={
                        setSelectedLayout
                    }
                />
                <textarea
                    value={text}
                    readOnly
                    className="
        text-output
      "
                />
                <Keyboard
                    layout={layouts[selectedLayout]}
                    pressedKeys={pressedKeys}
                    capsLock={capsLock}
                    shiftPressed={shiftPressed}
                    onKeyPress={handleKeyPress}
                    onCapsLockToggle={() => setCapsLock(prev => !prev)}
                    onShiftToggle={() => setShiftPressed(prev => !prev)}
                />
            </div>
        </div>
    );
}

export default Dashboard;