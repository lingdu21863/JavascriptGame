export class UI {
    constructor(game) {
        this.game = game;
        this.fontSize = 30;
        this.fontFamily = 'Helvetica';
    }
    draw(context) {
        context.save();
        context.shadowOffsetX = 2;
        context.shadowOffsetY = 3;
        context.shadowColor = 'white';
        context.shadowBlur = 0;
        // px 后面有空格
        context.font = this.fontSize + 'px ' + this.fontFamily;
        context.textAlign = 'left';
        context.fillStyle = this.game.fontColor;
        // 分数
        context.fillText('Score: ' + this.game.score, 20, 50);
        context.font = this.fontSize * 0.8 + 'px ' + this.fontFamily;
        context.fillText('Time: ' + this.game.time, 20, 80);
        if (this.game.gameOver) {
            context.textAlign = 'center';
            context.font = this.fontSize * 2 + 'px ' + this.fontFamily;
            if(this.game.score > 5){
                context.fillText('GG' + this.game.width * 0.5, this.game.height * 0.5);
            }else {
                context.fillText('HF' + this.game.width * 0.5, this.game.height * 0.5);
            }
            
        }
        context.restore();
    }
}