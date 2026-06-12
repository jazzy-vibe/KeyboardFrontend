function LayoutSelector({
  selectedLayout,
  setSelectedLayout
}) {
  return (
    <select
      className="
        border
        p-2
        rounded-lg
      "
      value={selectedLayout}
      onChange={(e) =>
        setSelectedLayout(
          e.target.value
        )
      }
    >
      <option value="qwerty">
        QWERTY
      </option>
      <option value="dvorak">
        DVORAK
      </option>
      <option value="custom">
        CUSTOM
      </option>
    </select>
  );
}

export default LayoutSelector;