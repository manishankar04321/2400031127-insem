import React from "react";
import "./index.css";
import "./App.css";

function UserCard({ name, age, bio }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p className="age">Age: {age}</p>
      <p>{bio}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <UserCard
        name="John Doe"
        age={30}
        bio="A creative full-stack developer who loves solving problems with code."
      />
    </div>
  );
}

export default App;
