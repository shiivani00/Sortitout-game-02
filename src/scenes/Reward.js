export class Reward extends Phaser.Scene {
    constructor() {
        super('Reward');
    }

    init(data) {
        this.score = data.score || 0;
    }

    preload() {
        this.load.image('rewardDonut', 'assets/reward-donut.png');
        this.load.image('rewardCoffee', 'assets/reward-coffee.png');
        this.load.image('rewardCake', 'assets/reward-cake.png');
    }

    create() {
        let rewardKey = 'rewardDonut';

        if (this.score >= 0 && this.score <= 100) {
            rewardKey = 'rewardDonut';
        } else if (this.score >= 101 && this.score <= 500) {
            rewardKey = 'rewardCoffee';
        } else {
            rewardKey = 'rewardCake';
        }

        // Background
        this.add.image(180, 320, rewardKey).setDisplaySize(360, 640);

        // ===== SCORE BOX (centered, with shadow like reference) =====
        
        // Shadow
       // this.add.rectangle(184, 114, 180, 50, 0x000000)
          //  .setAlpha(0.6);

        // Main box
        this.add.rectangle(180, 128, 180, 50, 0xe8e8dc)
            .setStrokeStyle(2, 0x000000);

        // Score text
        this.add.text(180, 128, 'Score: ' + this.score, {
            fontSize: '24px',
            color: '#000000',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        // ===== X BUTTON (top right, styled like reference) =====

        // Shadow
        this.add.rectangle(326, 46, 40, 40, 0x000000)
            .setAlpha(0.6);

        // Button
        const closeButton = this.add.rectangle(320, 40, 40, 40, 0xe6e1d6)
            .setStrokeStyle(2, 0x000000)
            .setInteractive();

        // X text
        this.add.text(320, 40, 'X', {
            fontSize: '24px',
            color: '#000000',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        closeButton.on('pointerdown', () => {
            window.close();

            this.time.delayedCall(100, () => {
                this.scene.start('Start');
            });
        });
    }
}