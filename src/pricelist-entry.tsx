import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './style.css';
import Pricelist from './Pricelist';

const root = document.getElementById('root')!;
if (root.hasChildNodes()) hydrateRoot(root, <Pricelist/>);
else createRoot(root).render(<Pricelist/>);
