import React from 'react';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer style={{ textAlign: 'center', color: '#ffffff', marginTop: '70px' }}>
            <small> {year} CycleVie ReactJs . Tous droits réservés avec AABBOUR Abdelaziz</small>
        </footer>
    );
};

export default Footer;