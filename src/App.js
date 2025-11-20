import React, { Component } from "react";
import Header from "./components/Header";
import Song from "./components/Song";
import "./App.css";

class App extends Component {

  componentDidMount() {
    console.log("La aplicación se ha cargado correctamente");
  }

  render() {
    return (
      <div className="App">
        <Header />

        <div className="songs-container">
          <Song titulo="Blinding Lights" artista="The Weeknd" duracion="3:20" />
          <Song titulo="Bohemian Rhapsody" artista="Queen" duracion="5:55" />
          <Song titulo="Someone Like You" artista="Adele" duracion="4:45" />
        </div>

      </div>
    );
  }
}

export default App;
