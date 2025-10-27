class powerUp1Prefab extends Phaser.GameObjects.Sprite
{
    constructor(_scene, _posX, _posY) {
        super(_scene, _posX, _posY, 'powerUp1', 0);
        _scene.add.existing(this);
        _scene.physics.add.existing(this);   // <- cuerpo Arcade

        this.setOrigin(0.5, 1).setScale(0.8);
        this.setActive(true).setVisible(true);
        this.anims.play('powerUp1Anim', true);
    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);
        if (this.y >= config.height + 16) {
        this.setActive(false).setVisible(false);
        this.body.stop();
        }
    }
}