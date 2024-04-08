export const states = {
    STADING_LEFT: 0,
    STADING_RIGHT: 1,
    SITTING_LEFT: 2,
    SITTING_RIGHT: 3,

}

class State {
    constructor(state) {
        this.state = state;
    }
}

export class StadingLeft extends State {
    constructor(player) {
        super('STADING_LEFT');
        this.player = player;
    }
    enter() {
        this.player.frameY = 1;
    }
    handleInput(input) {
        if (input === 'PRESS right') this.player.setState(states.STADING_RIGHT);
        else if(input === 'PRESS down') this.player.setState(states.SITTING_LEFT);
    }
}

export class StadingRight extends State {
    constructor(player) {
        super('STADING_RIGHT');
        this.player = player;
    }
    enter() {
        this.player.frameY = 0;
    }
    handleInput(input) {
        if (input === 'PRESS left') this.player.setState(states.STADING_LEFT);
        else if(input === 'PRESS down') this.player.setState(states.SITTING_RIGHT);
    }
}


export class SittingLeft extends State {
    constructor(player) {
        super('STTING_LEFT');
        this.player = player;
    }
    enter() {
        this.player.frameY = 9;
    }
    handleInput(input) {
        if (input === 'PRESS right') this.player.setState(states.SITTING_RIGHT);
        else if( input === 'PRESS up')this.player.setState(states.STADING_LEFT);
    }
}

export class SittingRight extends State {
    constructor(player) {
        super('STTING_RIGHT');
        this.player = player;
    }
    enter() {
        this.player.frameY = 8;
    }
    handleInput(input) {
        if (input === 'PRESS left') this.player.setState(states.SITTING_LEFT);
        else if( input === 'PRESS up')this.player.setState(states.STADING_RIGHT);
    }
}