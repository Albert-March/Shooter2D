class enemyBulletPrefab extends Phaser.GameObjects.Sprite
{
    //_bullet = this.add.sprite(this.nave.x,this.nave.body.top,'bullet');
    constructor(_scene,_posX,_posY,_spriteTag='enemyBullet')
    {
        super(_scene,_posX,_posY,_spriteTag);
        _scene.add.existing(this);
    }

    preUpdate()
    {
        if(this.y >= config.height)
        {
            this.setActive(false);
        }
    }
}