/* eslint-disable react/prop-types */
const Input = ({handleChange,value,hint,handleKeyDown}) => {
  return (
    <div className="input">
      <label htmlFor="input" >
        {hint}
      </label>
      <input
        type="text"
        id="input"
        value={value}
        onKeyDown={handleKeyDown}
        onChange={handleChange}
      />
    </div>
  );
};

export default Input;
