export class Game extends Phaser.Scene {
    constructor() {
        super('Game');
    }

    preload() {
        // 这里加载游戏需要的素材，比如玩家、敌人、道具等
        // this.load.image('player', 'assets/player.png');
    }

    create() {
        // 先加个文字提示，确认场景切换成功
        this.add.text(640, 360, '游戏开始了！', { 
            fontSize: '40px', 
            fill: '#ffffff' 
        }).setOrigin(0.5);

        // 后面可以在这里写你的游戏逻辑，比如玩家控制、敌人生成等
    }

    update() {
        // 游戏循环逻辑，比如移动、碰撞检测等
    }
}