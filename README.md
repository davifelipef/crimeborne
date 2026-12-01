# Crimeborne

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=flat&logo=pwa&logoColor=white)
![Status](https://img.shields.io/badge/Status-In%20Development-orange)

_Every crime leaves a mark._

## About

**Crimeborne** is a card-based crime simulator where every decision has consequences.

Build a criminal career, undertake missions, manage resources, acquire assets, and face the consequences of your actions.

The game combines choice-driven gameplay, RPG progression, resource management, and risk-based mechanics through a mobile-first interface, with a planned retro-inspired pixel art visual identity.

## Play

[Play Crimeborne](https://davifelipef.github.io/crimeborne/)

The game is currently under active development.

## Genre

- Card-Based Crime Simulator
- Choice-Based Game
- Menu-Based RPG
- Resource Management
- Text-Based Simulation
- Permadeath

## Features

### Implemented

- Single-player gameplay
- Mobile-first responsive interface
- Card-based decision system
- Mission selection and planning
- Dynamic mission execution
- Mission requirements and equipment validation
- Item catalog and inventory system
- Wanted level system
- Criminal career indicator
- Mission timers
- Temporary mission loot
- Mission outcome screens
- Exploration and internal navigation
- Police alert visual effects
- Light and dark themes
- Portuguese (Brazil) and English (US) localization
- Initial Progressive Web App support

### Planned

- Persistent criminal career progression
- Mission rewards and player economy
- Arrest and imprisonment
- Permadeath and game reset
- Expanded crime catalog
- Dynamic world events
- Health system
- Weapon and equipment stores
- Grocery stores
- Vehicle acquisition and management
- Vehicle repair and customization
- Real estate acquisition and management
- Criminal career history
- Local save system
- Full offline support
- Retro-style pixel art illustrations

## Gameplay

The core gameplay loop consists of four stages:

1. **Planning:** Select a crime and prepare the required equipment.
2. **Execution:** Make decisions, manage risks, and complete mission objectives.
3. **Resolution:** Face the consequences of your actions and determine the mission outcome.
4. **Progression:** Manage your resources, expand your assets, and develop your criminal career.

Between missions, players can explore the world and access different establishments and services.

Every decision contributes to shaping the player's criminal career.

## Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript (ES Modules)
- Vite
- Progressive Web App (PWA)
- GitHub Actions
- GitHub Pages

## Architecture

Crimeborne is built as a modular, state-driven single-page application, without external UI frameworks or backend dependencies.

Its architecture separates game logic, state management, data definitions, user interface, localization, and styling.

The data-driven mission system is designed to support new crimes, decisions, items, and gameplay mechanics without requiring major changes to the core engine.

## Running Locally

Clone the repository:

```bash
git clone https://github.com/davifelipef/crimeborne.git
cd crimeborne
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Development Status

Crimeborne is currently in early development.

The initial development phase focuses on establishing a complete, playable crime simulation loop and a modular foundation for future gameplay expansion.

## Disclaimer

Crimeborne is a fictional video game created for entertainment purposes. Its characters, events, and gameplay mechanics do not represent or encourage real-world criminal activity.

## Copyright

Copyright © 2026 Davi Felipe Ferreira Lopes Rodrigues.

All rights reserved.

The source code is publicly accessible for viewing purposes. No permission is granted to reproduce, redistribute, modify, or commercially exploit this project without prior authorization from the copyright holder.
