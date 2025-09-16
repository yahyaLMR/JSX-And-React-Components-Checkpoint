import "./App.css";
import Price from "./Price";
import Name from "./Name";
import Description from "./Description";
import Image from "./Image";
function App() {
  let name = ""
  return (
    <div style={{display:'flex',flexDirection:'column',alignItems:'center'}}>
      <div className="card" style={{width:'16rem',margin:'20px',boxShadow:'5px 5px 15px 5px',borderRadius:'20px' }}>
        <Image />
        <div className="card-body">
          <h5 className="card-title">
            <Name />
          </h5>
          <h4><Price/></h4>
          <p className="card-text">
            <Description />
          </p>
          <a href="#" className="btn btn-primary"style={{transition:'all 300ms'}}>
           Order Now
          </a>
        </div>
      </div>
      <h5>Hello, {!name?'there!':name}</h5>
    </div>
  );
}

export default App;
