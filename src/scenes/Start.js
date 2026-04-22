export class Start extends Phaser.Scene {
    constructor() {
        super('Start');
    }

    preload() {
        this.load.image('bgStart', 'assets/bg-start.png');
        this.load.audio('startSound', 'assets/start-sound.mp3');
    }

    create() {
        // Background
        this.add.image(180, 320, 'bgStart').setDisplaySize(360, 640);

        // Button shadow (slight offset)
        this.add.rectangle(185, 575, 160, 55, 0x000000)
            .setOrigin(0.5)
            .setAlpha(0.6);

        // Main button
        const startButton = this.add.rectangle(180, 570, 160, 55, 0xe8e8dc)
            .setStrokeStyle(2, 0x000000)
            .setInteractive();

        // Button text
        this.add.text(180, 570, 'START', {
            fontSize: '28px',
            color: '#000000',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // Click action
        startButton.on('pointerdown', () => {
            this.sound.play('startSound');

            this.time.delayedCall(250, () => {
                this.scene.start('Game');
            });
        });
    }
}