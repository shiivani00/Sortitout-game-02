export class Game extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    preload() {
        this.load.image('bgGame', 'assets/bg-game.png');

        this.load.image('binDry', 'assets/bin-drywaste.png');
        this.load.image('binWet', 'assets/bin-wetwaste.png');
        this.load.image('binRecycle', 'assets/bin-recyclablewaste.png');

        this.load.image('dry1', 'assets/dry-hanger.png');
        this.load.image('dry2', 'assets/dry-wrapper.png');

        this.load.image('wet1', 'assets/wet-apple.png');
        this.load.image('wet2', 'assets/wet-fishbone.png');

        this.load.image('rec1', 'assets/recycle-bottle.png');
        this.load.image('rec2', 'assets/recycle-can.png');

        this.load.audio('catchSound', 'assets/catch-sound.mp3');
        this.load.audio('gameOverSound', 'assets/gameover-sound.mp3');
    }

    create() {
        this.add.image(180, 320, 'bgGame').setDisplaySize(360, 640);

        this.score = 0;
        this.timeElapsed = 0;
        this.fallSpeed = 2;
        this.trashItems = [];

        this.wasteData = {
            dry: ['dry1', 'dry2'],
            wet: ['wet1', 'wet2'],
            recyclable: ['rec1', 'rec2']
        };

        this.binTypes = ['dry', 'wet', 'recyclable'];

        this.binImageKeys = {
            dry: 'binDry',
            wet: 'binWet',
            recyclable: 'binRecycle'
        };

        this.binLabelsTop = {
            dry: 'DRY WASTE',
            wet: 'WET WASTE',
            recyclable: 'RECYCLABLE WASTE'
        };

        this.currentBinType = 'dry';
        this.isGameOver = false;

        // Create trash first so it stays behind top bar and text
        this.createTrashItem('left');
        this.createTrashItem('right');

        // Top bar background
        this.add.rectangle(180, 55, 360, 90, 0xe8e8dc)
            .setStrokeStyle(2, 0x000000);

        this.timeText = this.add.text(40, 30, 'Time\n00:00', {
            fontSize: '18px',
            color: '#2b2b2b',
            align: 'center'
        }).setOrigin(0.5, 0);

        this.currentBinText = this.add.text(180, 30, 'Current Bin\nDRY WASTE', {
            fontSize: '20px',
            color: '#2b2b2b',
            align: 'center'
        }).setOrigin(0.5, 0);

        this.scoreText = this.add.text(320, 30, 'Score\n0', {
            fontSize: '18px',
            color: '#2b2b2b',
            align: 'center'
        }).setOrigin(0.5, 0);

        this.bin = this.add.image(180, 560, this.binImageKeys[this.currentBinType]);
        this.bin.setScale(0.2);

        this.input.on('pointermove', (pointer) => {
            if (pointer.isDown && !this.isGameOver) {
                this.bin.x = Phaser.Math.Clamp(pointer.x, 65, 295);
            }
        });

        this.time.addEvent({
            delay: 1000,
            callback: () => {
                if (!this.isGameOver) {
                    this.timeElapsed++;
                    this.updateTimer();
                }
            },
            loop: true
        });
    }

    update() {
        if (this.isGameOver) return;

        const fadeStart = 420;
        const fadeEnd = 620;

        for (let i = 0; i < this.trashItems.length; i++) {
            const item = this.trashItems[i];

            item.shape.y += item.speed;

            if (item.shape.y > fadeStart) {
                let progress = (item.shape.y - fadeStart) / (fadeEnd - fadeStart);
                progress = Phaser.Math.Clamp(progress, 0, 1);
                item.shape.alpha = 1 - progress;
            } else {
                item.shape.alpha = 1;
            }

            if (
                item.shape.y > 520 &&
                item.shape.y < 640 &&
                Math.abs(item.shape.x - this.bin.x) < 30
            ) {
                if (item.type === this.currentBinType) {
                    this.sound.play('catchSound');

                    this.score += 10;
                    this.scoreText.setText('Score\n' + this.score);

                    this.increaseSpeed();
                    this.changeBin();
                    this.resetTrashItem(item);
                } else {
                    this.isGameOver = true;
                    this.sound.play('gameOverSound');

                    this.time.delayedCall(600, () => {
                        this.scene.start('Reward', { score: this.score });
                    });

                    return;
                }
            }

            if (item.shape.y > 680) {
                this.resetTrashItem(item);
            }
        }
    }

    createTrashItem(xZone) {
        const randomType = Phaser.Utils.Array.GetRandom(this.binTypes);
        const randomKey = Phaser.Utils.Array.GetRandom(this.wasteData[randomType]);

        let x;
        let y;

        if (xZone === 'left') {
            x = Phaser.Math.Between(60, 140);
            y = Phaser.Math.Between(40, 100);
        } else {
            x = Phaser.Math.Between(220, 300);
            y = Phaser.Math.Between(-180, -80);
        }

        const shape = this.add.image(x, y, randomKey);
        shape.setScale(0.8);

        const item = {
            type: randomType,
            key: randomKey,
            shape: shape,
            zone: xZone,
            speed: this.fallSpeed + Phaser.Math.FloatBetween(-0.2, 0.2)
        };

        this.trashItems.push(item);
    }

    resetTrashItem(item) {
        const randomType = Phaser.Utils.Array.GetRandom(this.binTypes);
        const randomKey = Phaser.Utils.Array.GetRandom(this.wasteData[randomType]);

        item.type = randomType;
        item.key = randomKey;

        item.shape.setTexture(randomKey);
        item.shape.setScale(0.8);

        if (item.zone === 'left') {
            item.shape.x = Phaser.Math.Between(60, 140);
            item.shape.y = Phaser.Math.Between(40, 100);
        } else {
            item.shape.x = Phaser.Math.Between(220, 300);
            item.shape.y = Phaser.Math.Between(-180, -80);
        }

        item.shape.alpha = 1;
        item.speed = this.fallSpeed + Phaser.Math.FloatBetween(-0.2, 0.2);
    }

    increaseSpeed() {
        this.fallSpeed += 0.15;

        for (let i = 0; i < this.trashItems.length; i++) {
            this.trashItems[i].speed = this.fallSpeed + Phaser.Math.FloatBetween(-0.2, 0.2);
        }
    }

    changeBin() {
        let newBinType = Phaser.Utils.Array.GetRandom(this.binTypes);

        while (newBinType === this.currentBinType) {
            newBinType = Phaser.Utils.Array.GetRandom(this.binTypes);
        }

        this.currentBinType = newBinType;

        this.bin.setTexture(this.binImageKeys[this.currentBinType]);
        this.bin.setScale(0.2);

        this.currentBinText.setText('Current Bin\n' + this.binLabelsTop[this.currentBinType]);
    }

    updateTimer() {
        const minutes = String(Math.floor(this.timeElapsed / 60)).padStart(2, '0');
        const seconds = String(this.timeElapsed % 60).padStart(2, '0');
        this.timeText.setText(`Time\n${minutes}:${seconds}`);
    }
}