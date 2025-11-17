const ButtonComponent = function ({ name, className, ...rest }) {
  return (
    <button className={className} {...rest}>
      {name}
    </button>
  );
};

export default ButtonComponent;
