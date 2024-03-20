/**@type {THMLCanvasElement} */

const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');
CANVAS_WIDTH = canvas.width = 500;
CANVAS_HEIGHT = canvas.height = 1000;
/*
enemy1 = {
    x: 0,
    y: 0,
    width: 200,
    height: 200,
}*/

class Enemy{
    constructor(){
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }
    update(){

    }
    draw(){
        ctx.fillRect(this.x,this.y,this.width,this.height)
    }

}

const enemy1 = new Enemy();

function animate(){
    ctx.clearRect(0,0,CANVAS_WIDTH,CANVAS_HEIGHT);
    enemy1.x++;
    ctx.fillRect(enemy1.x,enemy1.y,enemy1.width,enemy1.height);
    requestAnimationFrame(animate);
}

animate();


