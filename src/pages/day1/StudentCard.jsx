function StudentCard({name,course,batch}){
    return(
        <div style={{
            border:"1px solid black",
            padding:"10px",
            margin:"10px",
            borderRadius:"10px"
        }}>
          
          <h2>{name}</h2>
          <p>Course:{course}</p>
          <p>Batch:{batch}</p>

        </div>
    )
}

export default StudentCard;