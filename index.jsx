import React from 'react'

const CustomButton = ({text="Button", onClick}) => {
  return (
<button onClick={onClick} style={{
        padding: "10px 20px",
        backgroundColor: "#4f46e5",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer"
      }}>{text}</button>  )
}

export default CustomButton