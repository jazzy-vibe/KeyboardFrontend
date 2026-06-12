export default {
  name: "DVORAK",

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

    Minus: { normal: "[", shift: "{" },
    Equal: { normal: "]", shift: "}" },

    BracketLeft: { normal: "/", shift: "?" },
    BracketRight: { normal: "=", shift: "+" },

    Backslash: { normal: "\\", shift: "|" },

    KeyQ: { normal: "'", shift: "\"" },
    KeyW: { normal: ",", shift: "<" },
    KeyE: { normal: ".", shift: ">" },
    KeyR: { normal: "p", shift: "P" },
    KeyT: { normal: "y", shift: "Y" },
    KeyY: { normal: "f", shift: "F" },
    KeyU: { normal: "g", shift: "G" },
    KeyI: { normal: "c", shift: "C" },
    KeyO: { normal: "r", shift: "R" },
    KeyP: { normal: "l", shift: "L" },

    KeyA: { normal: "a", shift: "A" },
    KeyS: { normal: "o", shift: "O" },
    KeyD: { normal: "e", shift: "E" },
    KeyF: { normal: "u", shift: "U" },
    KeyG: { normal: "i", shift: "I" },
    KeyH: { normal: "d", shift: "D" },
    KeyJ: { normal: "h", shift: "H" },
    KeyK: { normal: "t", shift: "T" },
    KeyL: { normal: "n", shift: "N" },

    Semicolon: { normal: "s", shift: "S" },
    Quote: { normal: "-", shift: "_" },

    KeyZ: { normal: ";", shift: ":" },
    KeyX: { normal: "q", shift: "X" },
    KeyC: { normal: "j", shift: "J" },
    KeyV: { normal: "k", shift: "K" },
    KeyB: { normal: "x", shift: "X" },
    KeyN: { normal: "b", shift: "B" },
    KeyM: { normal: "m", shift: "M" },

    Comma: { normal: "w", shift: "W" },
    Period: { normal: "v", shift: "V" },
    Slash: { normal: "z", shift: "Z" },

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
      { code: "Minus", label: "[" },
      { code: "Equal", label: "]" }
    ],
    [
      { code: "KeyQ", label: "'" },
      { code: "KeyW", label: "," },
      { code: "KeyE", label: "." },
      { code: "KeyR", label: "P" },
      { code: "KeyT", label: "Y" },
      { code: "KeyY", label: "F" },
      { code: "KeyU", label: "G" },
      { code: "KeyI", label: "C" },
      { code: "KeyO", label: "R" },
      { code: "KeyP", label: "L" },
      { code: "BracketLeft", label: "/" },
      { code: "BracketRight", label: "=" }
    ],
    [
      { code: "KeyA", label: "A" },
      { code: "KeyS", label: "O" },
      { code: "KeyD", label: "E" },
      { code: "KeyF", label: "U" },
      { code: "KeyG", label: "I" },
      { code: "KeyH", label: "D" },
      { code: "KeyJ", label: "H" },
      { code: "KeyK", label: "T" },
      { code: "KeyL", label: "N" },
      { code: "Semicolon", label: "S" },
      { code: "Quote", label: "-" }
    ],
    [
      { code: "KeyZ", label: ";" },
      { code: "KeyX", label: "Q" },
      { code: "KeyC", label: "J" },
      { code: "KeyV", label: "K" },
      { code: "KeyB", label: "X" },
      { code: "KeyN", label: "B" },
      { code: "KeyM", label: "M" },
      { code: "Comma", label: "W" },
      { code: "Period", label: "V" },
      { code: "Slash", label: "Z" },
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