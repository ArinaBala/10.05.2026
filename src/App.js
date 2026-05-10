import './App.css';


const club = {
  name: "FC Barcelona",
  city: "Barcelona",
  founded: 1899,
  stadium: "Camp Nou"
};


function ClubInfo() {
  return (
    <div className="card">
      <h2>Club Info</h2>
      <p>Name: {club.name}</p>
      <p>City: {club.city}</p>
      <p>Founded: {club.founded}</p>
      <p>Stadium: {club.stadium}</p>
    </div>
  );
}


function Achievements() {

  const data = {
    cups: 95,
    medals: 120,
    goals: 3000
  };

  return (
    <div className="card">
      <h2>Achievements</h2>
      <p>Cups: {data.cups}</p>
      <p>Medals: {data.medals}</p>
      <p>Goals: {data.goals}</p>
    </div>
  );
}


function Team() {

  const players = [
    "Lewandowski",
    "Pedri",
    "Gavi",
    "Ter Stegen"
  ];

  return (
    <div className="card">
      <h2>Team</h2>

      <ul>
        {players.map((player, index) => (
          <li key={index}>{player}</li>
        ))}
      </ul>

    </div>
  );
}


function App() {
  return (
    <div className="App">

      <h1>{club.name}</h1>

      <ClubInfo />
      <Achievements />
      <Team />

    </div>
  );
}

export default App;