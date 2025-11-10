import React, { Component } from 'react';
import './NotesAutoSave.css';

class NotesAutoSave extends Component {
  constructor(props) {
    super(props);
    this.state = {
      noteAziz: '',
      lastSaveAabbour: null
    };
  }


  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // |||||||||||hada le message de Did Mount : Le composant est monté.---------------||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

  componentDidMount() {
    console.log('componentDidMount() : Le composant est monté.');

    const savedNote = localStorage.getItem('noteAziz');
    const savedTime = localStorage.getItem('lastSaveAabbour');

    if (savedNote) {
      this.setState({
        noteAziz: savedNote,
        lastSaveAabbour: savedTime
      });
    }

  }

  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // |||||||||||hada le message de dib update : Données sauvegardées automatiquement.||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

  componentDidUpdate(prevProps, prevState) {
    console.log('Données sauvegardées automatiquement.');

    if (prevState.noteAziz !== this.state.noteAziz) {
      localStorage.setItem('noteAziz', this.state.noteAziz);
      const now = new Date().toLocaleString();
      localStorage.setItem('lastSaveAabbour', now);
      if (this.state.lastSaveAabbour !== now) {
        this.setState({ lastSaveAabbour: now });
      }
    }
  }

  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // |||||||||||hada le message de Will unmount : Le composant va être démonté.------||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||


  componentWillUnmount() {
    console.log('Le composant va être démonté.');
  }

  handleChange = (e) => {
    const texte = e.target.value;
    if (texte.length <= 500) {
      this.setState({ noteAziz: texte });
    }
  }


  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // |||||||||||-----------------hadi bach n meseho data mn localstorage-------------||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
  
  clearNote = () => {
    localStorage.removeItem('noteAziz');
    localStorage.removeItem('lastSaveAabbour');
    this.setState({ noteAziz: '', lastSaveAabbour: null });
    console.log('Note effacée par l\'utilisateur.');
  }


  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // |||||||||||------------------hadi bach n save data mn localstorage--------------||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||



  SaveNote = () => {
    localStorage.setItem('noteAziz', this.state.noteAziz);
    const now = new Date().toLocaleString();
    localStorage.setItem('lastSaveAabbour', now);
    this.setState({ lastSaveAabbour: now });
    console.log('Note sauvegardée manuellement par l\'utilisateur.');
  }



  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // |||||||||||------------------Pour affichage de code avec render ----------------||||||||||||||||||
  // |||||||||||---------------------------------------------------------------------||||||||||||||||||
  // ||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||||

  render() {
    const { noteAziz, lastSaveAabbour } = this.state;
    const remainingChars =  noteAziz.length + " / 500";

    return (
      <div className="note-container">
        <h1>TP Component Life Cycle</h1>
        <h2>Gestion automatique des notes dans un carnet numérique</h2>
        

        <textarea
          value={noteAziz}
          onChange={this.handleChange}
          placeholder="Écrivez ici vos notes sur le stagiaire..."
        />

        <div className="info">
          <p> La note est sauvegardée automatiquement dans votre navigateur part apk de localStorage .</p>
          <p> Caractères restants : {remainingChars}</p>

          {lastSaveAabbour && (
            <p className="time"> Dernière sauvegarde : {lastSaveAabbour}</p>
          )}
          
        </div>

        <button onClick={this.clearNote} className="btn-clear">
          Effacer la note
        </button>

        <button style={{marginLeft: "20px"}}
         onClick={this.SaveNote} className="btn-clear">
          Sauvegarder la note
        </button>

      </div>
    );
  }
}

export default NotesAutoSave;
