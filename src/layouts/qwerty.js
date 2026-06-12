export default {
  name: "QWERTY",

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

    BracketLeft: { normal: "[", shift: "{" },
    BracketRight: { normal: "]", shift: "}" },

    Backslash: { normal: "\\", shift: "|" },

    KeyQ: { normal: "q", shift: "Q" },
    KeyW: { normal: "w", shift: "W" },
    KeyE: { normal: "e", shift: "E" },
    KeyR: { normal: "r", shift: "R" },
    KeyT: { normal: "t", shift: "T" },
    KeyY: { normal: "y", shift: "Y" },
    KeyU: { normal: "u", shift: "U" },
    KeyI: { normal: "i", shift: "I" },
    KeyO: { normal: "o", shift: "O" },
    KeyP: { normal: "p", shift: "P" },

    KeyA: { normal: "a", shift: "A" },
    KeyS: { normal: "s", shift: "S" },
    KeyD: { normal: "d", shift: "D" },
    KeyF: { normal: "f", shift: "F" },
    KeyG: { normal: "g", shift: "G" },
    KeyH: { normal: "h", shift: "H" },
    KeyJ: { normal: "j", shift: "J" },
    KeyK: { normal: "k", shift: "K" },
    KeyL: { normal: "l", shift: "L" },

    Semicolon: { normal: ";", shift: ":" },
    Quote: { normal: "'", shift: "\"" },

    KeyZ: { normal: "z", shift: "Z" },
    KeyX: { normal: "x", shift: "X" },
    KeyC: { normal: "c", shift: "C" },
    KeyV: { normal: "v", shift: "V" },
    KeyB: { normal: "b", shift: "B" },
    KeyN: { normal: "n", shift: "N" },
    KeyM: { normal: "m", shift: "M" },

    Comma: { normal: ",", shift: "<" },
    Period: { normal: ".", shift: ">" },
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
      { code: "KeyE", label: "E" },
      { code: "KeyR", label: "R" },
      { code: "KeyT", label: "T" },
      { code: "KeyY", label: "Y" },
      { code: "KeyU", label: "U" },
      { code: "KeyI", label: "I" },
      { code: "KeyO", label: "O" },
      { code: "KeyP", label: "P" },
      { code: "BracketLeft", label: "[" },
      { code: "BracketRight", label: "]" }
    ],
    [
      { code: "KeyA", label: "A" },
      { code: "KeyS", label: "S" },
      { code: "KeyD", label: "D" },
      { code: "KeyF", label: "F" },
      { code: "KeyG", label: "G" },
      { code: "KeyH", label: "H" },
      { code: "KeyJ", label: "J" },
      { code: "KeyK", label: "K" },
      { code: "KeyL", label: "L" },
      { code: "Semicolon", label: ";" },
      { code: "Quote", label: "'" }
    ],
    [
      { code: "KeyZ", label: "Z" },
      { code: "KeyX", label: "X" },
      { code: "KeyC", label: "C" },
      { code: "KeyV", label: "V" },
      { code: "KeyB", label: "B" },
      { code: "KeyN", label: "N" },
      { code: "KeyM", label: "M" },
      { code: "Comma", label: "," },
      { code: "Period", label: "." },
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