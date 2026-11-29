function Button(props) {
  return (
    <button
      {...props}
      className="bg-slate-400 text-white p-2 rounded-md  hover:bg-slate-600 hover:scale-105 transition-all duration-200 cursor-pointer"
    >
      {props.children}
    </button>
  );
}

export default Button;
