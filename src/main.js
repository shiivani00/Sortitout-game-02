import { Start } from './scenes/Start.js';
import { Game } from './scenes/Game.js';
import { Reward } from './scenes/Reward.js';

const config = {
    type: Phaser.AUTO,
    title: 'Waste Sorter',
    description: '',
    parent: 'game-container',
    width: 360,
    height: 640,
    backgroundColor: '#f5efe6',
    pixelArt: false,
    scene: [Start, Game, Reward],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    }
};

new Phaser.Game(config);