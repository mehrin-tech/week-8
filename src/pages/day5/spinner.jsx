function Spinner(){
    return(
        <div style={styles.container}>
      <div style={styles.spinner}></div>
    </div> 
    )
}
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh"
    
  },
  spinner: {
    width: "30px",
    height: "30px",
    
    border: "5px solid #ccc",
    borderTop: "5px solid blue",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
  },
};
export default Spinner