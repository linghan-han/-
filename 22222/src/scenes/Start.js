export class Start extends Phaser.Scene {
    constructor() {
        super('Start');
    }

    preload() {
        // 背景
        this.load.image('background', 'assets/space.png'); 

        this.load.spritesheet('ship', 'assets/spaceship.png', {
            frameWidth: 176,
            frameHeight: 96
        });

        // 按钮资源
        this.load.image('btn_start', 'assets/ks.png');   // 开始
        this.load.image('btn_save',  'assets/bc.png');   // 保存
        this.load.image('btn_menu',  'assets/btn_menu.png');   // 菜单暂代
        this.load.image('btn_quit',  'assets/btn_quit.png');   // 退出暂代
    }

    create() {
        // 背景
        this.background = this.add.tileSprite(640, 360, 1280, 720, 'background');

        // 飞船动画
        const ship = this.add.sprite(640, 480, 'ship');
        this.anims.create({
            key: 'fly',
            frames: this.anims.generateFrameNumbers('ship', { start: 0, end: 2 }),
            frameRate: 15,
            repeat: -1
        });
        ship.play('fly');


        // ---------- 辅助函数：显示临时提示文字 ----------
        this.showTip = function (x, y, text, color = '#ffffff') {
            const tip = this.add.text(x, y, text, {
                fontSize: '24px',
                fill: color,
                fontFamily: 'Arial',
                align: 'center'
            }).setOrigin(0.5).setDepth(20); // 层级最高，不会被挡住

            // 2秒后文字淡出消失
            this.tweens.add({
                targets: tip,
                alpha: 0,
                y: y - 30, // 文字向上飘一下
                duration: 1500,
                onComplete: () => {
                    tip.destroy(); // 动画结束后销毁文字
                }
            });
        };


        // ---------- 1. 开始按钮（正常跳转游戏）----------
        const btnStart = this.add.image(640, 140, 'btn_start')
        .setInteractive({ useHandCursor: true })
        .setScale(0.18)
        .setDepth(10);

        btnStart.on('pointerdown', () => {
            console.log('✅ 进入游戏');
            this.scene.start('Game');
        });
        btnStart.on('pointerover', () => btnStart.setScale(0.2));
        btnStart.on('pointerout', () => btnStart.setScale(0.18));


        // ---------- 2. 菜单按钮（带提示）----------
        const btnMenu = this.add.image(640, 240, 'btn_menu')
        .setInteractive({ useHandCursor: true })
        .setScale(0.18)
        .setDepth(10);

        btnMenu.on('pointerdown', () => {
            console.log('✅ 菜单按钮被点击');
            this.showTip(640, 200, '菜单功能暂未开放', '#ffcc00');
        });
        btnMenu.on('pointerover', () => btnMenu.setScale(0.2));
        btnMenu.on('pointerout', () => btnMenu.setScale(0.18));


        // ---------- 3. 保存按钮（带提示 + 存档）----------
        const btnSave = this.add.image(640, 340, 'btn_save')
        .setInteractive({ useHandCursor: true })
        .setScale(0.18)
        .setDepth(10);

        btnSave.on('pointerdown', () => {
            let saveData = {
                name: "玩家存档",
                time: new Date().toLocaleString()
            };
            localStorage.setItem("gameSave", JSON.stringify(saveData));
            console.log('✅ 存档数据：', saveData);
            this.showTip(640, 300, '存档已保存！', '#00ff00');
        });
        btnSave.on('pointerover', () => btnSave.setScale(0.2));
        btnSave.on('pointerout', () => btnSave.setScale(0.18));


        // ---------- 4. 退出按钮（带提示）----------
        const btnQuit = this.add.image(640, 440, 'btn_quit')
        .setInteractive({ useHandCursor: true })
        .setScale(0.18)
        .setDepth(10);

        btnQuit.on('pointerdown', () => {
            console.log('✅ 退出按钮被点击');
            this.showTip(640, 400, '退出功能暂未开放', '#ff6666');
        });
        btnQuit.on('pointerover', () => btnQuit.setScale(0.2));
        btnQuit.on('pointerout', () => btnQuit.setScale(0.18));

    }

    update() {
        this.background.tilePositionX += 2;
    }
}