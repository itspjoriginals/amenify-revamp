import React from "react";

export const Button = React.forwardRef(
  (
    { 
      asChild = false, 
      className = "", 
      variant = "default", 
      type = "button", 
      ...props 
    },
    ref
  ) => {
    const Comp = asChild ? React.Fragment : "button"; 

    const variants = {
      default: "bg-neutral-900 text-white hover:bg-neutral-800",
      outline: "border border-neutral-900 text-neutral-900 bg-white hover:bg-neutral-50",
    };

    const classes = `px-4 py-2 font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-900 rounded ${variants[variant] || ""} ${className}`;

    return asChild ? (
      <Comp>
        {React.cloneElement(props.children, {
          ref,
          className: `${classes} ${props.children.props.className || ""}`,
        })}
      </Comp>
    ) : (
      <button ref={ref} type={type} className={classes} {...props} />
    );
  }
);
Button.displayName = "Button";
