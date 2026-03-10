import "./App.css";

function App() {
  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="avatar">N</div>
        <h2>Sachin kumar</h2> 
        <p className="bio">Future loading… ⏳ </p>
      </div>

      <div className="stats">
        <div>
          <span className="count">40</span>
          <span className="label">Following</span>
        </div>
        <div>
          <span className="count">12,143</span>
          <span className="label">Followers</span>
        </div>
      </div>

      <div className="hobbies">
        <h3>Hobbies</h3>
        <p> reading books 
          listning music 
        </p>
      </div>
    </div>
  );
}

export default App;
