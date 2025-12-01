const NavbarSvg = ({ children }) => {
  
  // If child is an <img>, convert it to SVG <image>
  const renderChild = () => {
    if (children?.type === "img") {
      return (
        <image
        className="text-zinc-700"
          href={children.props.src}
          width="45"
          height="45"
          x="-6"
          y="-8"
        />
      );
    }
    return children;
  };

  return (
    <svg
      width="60"
      height="66"
      viewBox="0 0 74 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1.19397 -8L1.36448 47.9283L3.81561 47.9496L1.36448 52.3544L1.22594 74.0789L22.7106 74.6596L24.8314 72.258L30.7993 75.8359L49.0762 76L54.0531 70.0929L58.2839 74.8738L72.234 74.4007L70.5183 -8H1.19397Z"
        fill="#F1AF06"
        stroke="black"
        strokeWidth="2.38805"
        strokeMiterlimit="2"
        strokeLinejoin="round"
      />

      {/* ICON SLOT */}
      <g transform="translate(20, 20)">
        {renderChild()}
      </g>
    </svg>
  );
};

export default NavbarSvg;
