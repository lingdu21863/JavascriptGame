class Paticle{
    constructor(game){
        this.game = game;
        this.markedForDeletion = false;
    }
    update (){
        this.x -= this.speedX + this.game.speed;
    }
}