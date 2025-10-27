const gamePrefs =
{
    NAVE_SPEED: 2,
    BULLET_SPEED: -100,
    ENEMY_SPEED: 20,
    ENEMY_BULLET_SPEED: 80,
    POWER_UP_SPEED: 30,
    MAX_VIDAS: 4,
    INITIAL_SCORE: 0
}



var config = 
{
    type:Phaser.AUTO,
    width:128,
    height:256,
    scene:[menu, gameState], //Array con las scenes/niveles
    render:
    {
        pixelArt:true
    },
    physics:
    {
        default: 'arcade', 
        arcade:
        {
            gravity:{y:0},
            debug:true
        }
    },
    scale:
    {
        mode:Phaser.Scale.FIT,
        autoCenter:Phaser.Scale.CENTER_BOUTH
    }
}


var juego = new Phaser.Game(config)