import React from 'react';
import NotesAutoSave from './components/NotesAutoSave';
import Footer from './components/Footer';

function App() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#360256ff', minHeight: '100vh', padding: '40px' }}>
      <NotesAutoSave />
      <Footer />
    </div>
  );
}

export default App;
