import React, { Component } from "react";

class Song extends Component {
  render() {
    const { titulo, artista, duracion } = this.props;
    return (
      <div className="song-card">
        <h3>{titulo}</h3>
        <p>Artista: {artista}</p>
        <p>Duración: {duracion}</p>
      </div>
    );
  }
}

export default Song;
