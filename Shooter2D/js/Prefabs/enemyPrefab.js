class enemyPrefab extends Phaser.GameObjects.Sprite
{
    constructor(_scene,_posX,_posY,_spriteTag)
    {
        super(_scene,_posX,_posY,_spriteTag='enemy');
        _scene.add.existing(this);
        this.setOrigin(0,1);
        this.health = 2;
        this.anims.play('idleEnemy');
    }

    preUpdate(time, delta)
    {
        if(this.y >= config.height)
        {
            this.setActive(false);
        }
        super.preUpdate(time, delta);
    }
}