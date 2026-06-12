export default {
  name: "CUSTOM",

  keys: {
    Digit1: { normal: "1", shift: "!" },
    Digit2: { normal: "2", shift: "@" },
    Digit3: { normal: "3", shift: "#" },
    Digit4: { normal: "4", shift: "$" },
    Digit5: { normal: "5", shift: "%" },
    Digit6: { normal: "6", shift: "^" },
    Digit7: { normal: "7", shift: "&" },
    Digit8: { normal: "8", shift: "*" },
    Digit9: { normal: "9", shift: "(" },
    Digit0: { normal: "0", shift: ")" },

    Minus: { normal: "-", shift: "_" },
    Equal: { normal: "=", shift: "+" },

    BracketLeft: { normal: "y", shift: "Y" },
    BracketRight: { normal: "o", shift: "O" },

    Backslash: { normal: "\\", shift: "|" },

    KeyQ: { normal: "q", shift: "Q" },
    KeyW: { normal: "w", shift: "W" },
    KeyE: { normal: "f", shift: "F" },
    KeyR: { normal: "p", shift: "P" },
    KeyT: { normal: "[", shift: "{" },
    KeyY: { normal: "]", shift: "}" },
    KeyU: { normal: "g", shift: "G" },
    KeyI: { normal: "j", shift: "J" },
    KeyO: { normal: "l", shift: "L" },
    KeyP: { normal: "u", shift: "U" },

    KeyA: { normal: "a", shift: "A" },
    KeyS: { normal: "r", shift: "R" },
    KeyD: { normal: "s", shift: "S" },
    KeyF: { normal: "t", shift: "T" },
    KeyG: { normal: ",", shift: "<" },
    KeyH: { normal: ".", shift: ">" },
    KeyJ: { normal: "d", shift: "D" },
    KeyK: { normal: "h", shift: "H" },
    KeyL: { normal: "n", shift: "N" },

    Semicolon: { normal: "e", shift: "E" },
    Quote: { normal: "i", shift: "I" },

    KeyZ: { normal: "z", shift: "Z" },
    KeyX: { normal: "x", shift: "X" },
    KeyC: { normal: "c", shift: "C" },
    KeyV: { normal: "v", shift: "V" },
    KeyB: { normal: ";", shift: ":" },
    KeyN: { normal: "'", shift: "\"" },
    KeyM: { normal: "b", shift: "B" },

    Comma: { normal: "k", shift: "K" },
    Period: { normal: "m", shift: "M" },
    Slash: { normal: "/", shift: "?" },

    Space: { normal: " ", shift: " " },
    Enter: { normal: "\n", shift: "\n" },
    Tab: { normal: "\t", shift: "\t" }
  },

  rows: [
    [
      { code: "Digit1", label: "1" },
      { code: "Digit2", label: "2" },
      { code: "Digit3", label: "3" },
      { code: "Digit4", label: "4" },
      { code: "Digit5", label: "5" },
      { code: "Digit6", label: "6" },
      { code: "Digit7", label: "7" },
      { code: "Digit8", label: "8" },
      { code: "Digit9", label: "9" },
      { code: "Digit0", label: "0" },
      { code: "Minus", label: "-" },
      { code: "Equal", label: "=" }
    ],
    [
      { code: "KeyQ", label: "Q" },
      { code: "KeyW", label: "W" },
      { code: "KeyE", label: "F" },
      { code: "KeyR", label: "P" },
      { code: "KeyT", label: "[" },
      { code: "KeyY", label: "]" },
      { code: "KeyU", label: "G" },
      { code: "KeyI", label: "J" },
      { code: "KeyO", label: "L" },
      { code: "KeyP", label: "U" },
      { code: "BracketLeft", label: "Y" },
      { code: "BracketRight", label: "O" }
    ],
    [
      { code: "KeyA", label: "A" },
      { code: "KeyS", label: "R" },
      { code: "KeyD", label: "S" },
      { code: "KeyF", label: "T" },
      { code: "KeyG", label: "," },
      { code: "KeyH", label: "." },
      { code: "KeyJ", label: "D" },
      { code: "KeyK", label: "H" },
      { code: "KeyL", label: "N" },
      { code: "Semicolon", label: "E" },
      { code: "Quote", label: "I" }
    ],
    [
      { code: "KeyZ", label: "Z" },
      { code: "KeyX", label: "X" },
      { code: "KeyC", label: "C" },
      { code: "KeyV", label: "V" },
      { code: "KeyB", label: ";" },
      { code: "KeyN", label: "'" },
      { code: "KeyM", label: "B" },
      { code: "Comma", label: "K" },
      { code: "Period", label: "M" },
      { code: "Slash", label: "/" },
      { code: "Backslash", label: "\\" }
    ],
    [
      { code: "CapsLock", label: "Caps" },
      { code: "Tab", label: "Tab" },
      { code: "Space", label: "Space" },
      { code: "Backspace", label: "⌫" },
      { code: "Enter", label: "↵" }
    ]
  ]
};