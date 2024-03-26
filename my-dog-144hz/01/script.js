// 定义变量，控制动画
let playerState = 'idle';
const dropdown = document.getElementById('animations');
// addEventListener 'change' 是一个特定的参数
dropdown.addEventListener('change',function(e){
    playerState = e.target.value;

})


const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d');
const CANVAS_WIDTH = canvas.width = 600;
const CANVAS_HEIGHT = canvas.height = 600;

const playerImage = new Image();
playerImage.src = '../src/img/01/项目1.png';
const spriteWidth = 575;
const spriteHeight = 523;
let gameFrame = 0;
// 控制游戏动画间隔
const staggerFrames = 10;
const spritAnimations = [];

const animationStates =[
    {
        name : 'idle',
        frames:7,
    },
    {
        name : 'jump',
        frames:7,
    },
    {
        name : 'fall',
        frames:7,
    },
    {
        name : 'run',
        frames:9,
    },
    {
        name : 'dizzy',
        frames:11,
    },
    {
        name : 'sit',
        frames:5,
    },
    {
        name : 'roll',
        frames:7,
    },
    {
        name : 'bite',
        frames:7,
    },
    {
        name : 'ko',
        frames:12,
    },
    {
        name : 'getHit',
        frames:4,
    },

];

// 把坐标封装进数组
animationStates.forEach((state,index) => {
    let frames = {
        loc: [],
    }
    for (let j = 0; j < state.frames; j++){
        let positionX = j * spriteWidth;
        let positionY = index * spriteHeight;
        frames.loc.push({x:positionX,y:positionY});
    }
    spritAnimations[state.name] = frames;
    
});
console.log(spritAnimations);

function animate() {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    // 增加动画之间的延迟
    let position = Math.floor(gameFrame/staggerFrames) % spritAnimations[playerState].loc.length;
    let frameX = spriteWidth * position;
    let frameY = spritAnimations[playerState].loc[position].y;
    ctx.drawImage(playerImage, frameX, frameY, spriteWidth, spriteHeight, 0, 0, spriteWidth, spriteHeight);
    
    gameFrame++;
    requestAnimationFrame(animate);
};

animate();