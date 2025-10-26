class powerUp extends Phaser.GameObjects.Sprite
{
    constructor(_scene,_posX,_posY,_spriteTag='powerUp')
    {
        super(_scene,_posX,_posY,_spriteTag);
        _scene.add.existing(this);

        this.type = 1;
    }

    preUpdate()
    {
        if(this.y<=0)
        {
            this.setActive(false);
        }
    }
}