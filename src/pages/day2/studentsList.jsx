import React from "react";

function StudentsList(){
    const students=[
    { id: 1, name: "Mehrin", course: "BCA" },
    { id: 2, name: "Aisha", course: "BSc" },
    { id: 3, name: "Niya", course: "BA" }
  ];

  return(
<div>
    <h2>StudentsList</h2>

    <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((std)=>(
            <li key={std.id}
            style={{
        background: "#f4f4f4",
        margin: "10px",
        padding: "10px",
        borderRadius: "5px"
      }}>{std.name}-{std.course}</li>
        ))}
    </ul>
</div>
  )
}

export default StudentsList;