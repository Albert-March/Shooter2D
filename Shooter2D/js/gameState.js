class gameState extends Phaser.Scene{
	constructor()
    {
        //LLamamos al constructor de la scene
        super({key:"gameState"});
    }

	preload()
    {//Cargamos los assets en memoria
        this.cameras.main.setBackgroundColor("113");
        this.load.setPath('assets/sprites');
        this.load.image('bg1','background_back.png');
        this.load.image('bg2','background_frontal.png');
        this.load.image('bullet','spr_bullet_0.png');
        this.load.image('enemyBullet','spr_enemy_bullet_0.png');

        this.load.spritesheet('nave','naveAnim.png',
        {frameWidth:16,frameHeight:24});

        this.load.spritesheet('enemy','enemy-medium.png',
        {frameWidth:32,frameHeight:16});

        this.load.spritesheet('explosion','explosion.png',
        {frameWidth:16,frameHeight:16});

        this.load.spritesheet('armor','spr_armor.png',
        {frameWidth:66,frameHeight:28});
    }
	create()
    {// Pintamos los assets en pantalla

        this.bg2 = this.add.tileSprite(0,0,config.width, config.height,'bg2').setOrigin(0);

        this.bg1 = this.add.tileSprite(0,0,config.width, config.height,'bg1').setOrigin(0);
        
        this.nave = this.physics.add.sprite(config.width/2,config.height*0.95,'nave').setScale(1);
        this.nave.body.setCollideWorldBounds(true);

        this.armor = this.add.sprite(8, 8, 'armor', 4).setOrigin(0,0).setScale(0.5).setScrollFactor(0).setDepth(9999);

        this.loadAnimations();

        this.loadPools();

        this.nave.anims.play('idle');

        this.nave.health = gamePrefs.MAX_VIDAS;
        this.nave.score = gamePrefs.INITIAL_SCORE;

        this.cursores = this.input.keyboard.createCursorKeys();

        //this.shootEnemyBullet();

        this.cursores.space.on
        (
            'down',
            //()=>{this.createBullet();}
            function()
            {
                this.createBullet();
            },
            this
        );

        this.time.addEvent
        (
            {
                delay:2*1000,
                callback: this.createEnemy,
                callbackScope:this,
                loop:true //repeat: -1
            }
        );

        //Collide bullet/enemy
        //this.physics.add.collider
        this.physics.add.overlap
        (
            this.bulletPool,
            this.enemyPool,
            this.killEnemy,
            null,
            this
        );

        //Collide enemyBullet/nave
        this.physics.add.overlap
        (
            this.enemyBulletPool,
            this.nave,
            this.collidePlayer,
            null,
            this
        );

        this.physics.add.overlap(
        this.powerUpPool,
        this.bulletPrefab,
        this.collectPowerUp,
        null,
        this
    );
    }

    createPowerUp(_x, _y, _type = 1)
    {
        // Buscar uno libre en la pool
        let _pu = this.powerUpPool.getFirst(false);

        if (!_pu)
        {
            // Crear nuevo y meter en la pool
            _pu = new powerUp(this, _x, _y, 'armor'); // usamos el sheet 'armor' que ya cargas
            this.powerUpPool.add(_pu);
        }
        else
        {
            // Reciclar
            _pu.setActive(true);
            _pu.body.reset(_x, _y);
        }

        // Guardar su tipo y aspecto visual
        _pu.type = _type;

        // Usamos frames distintos como “icono” por tipo
        // (elige los que te gusten del spritesheet 'armor')
        if (_type === 1) {
            _pu.setTexture('armor', 0);
        } else {
            _pu.setTexture('armor', 3);
        }

        _pu.setOrigin(0.5, 1);

        // Que caiga hacia abajo suavemente
        _pu.body.setVelocityY(gamePrefs.ENEMY_SPEED * 0.6);
    }

    killEnemy(_bullet, _enemy)
    {
        //Una _bullet ha impactado con un _enemy
        console.log('Impacto');

        //Crear una explosion
        this.createExplosion(_bullet);

        //_bullet.destroy();
        _bullet.setActive(false);
        _bullet.body.reset(-100,-100)

        //_enemy.destroy();
        _enemy.health--;
        if(_enemy.health>0)
        {
            //Invulerabilidad por x segundos al enemy
        }else
        {
            //Actualizar el score
            this.nave.score += 100;

            //Calcular el % de drop
            var dropProbability = Phaser.Math.Between(1, 100);

            if (dropProbability <= 20) {
                console.log("¡Drop!");
                var typeProbability = Phaser.Math.Between(1, 100);
                if (typeProbability <= 50) { //PowerUp 1

                }else{ //PowerUp 2

                }
            } else {
                console.log("No hay drop");
            }

            //Eliminar el enemigo
            _enemy.setActive(false);
            _enemy.body.reset(-200,-200);
        }
    }

    collidePlayer(_nave, _enemyBullet)
    {
        //Una _enemyBullet ha impactado con la nave
        console.log('Impacto');

        //Crear una explosion
        this.createExplosion(_enemyBullet);

        _enemyBullet.setActive(false);
        _enemyBullet.body.reset(-100,-100)
        

        //_enemy.destroy();
        this.nave.health--;
        const index = this.nave.health - 1;
        if(this.nave.health>0)
        {
            //Invulerabilidad por x segundos al enemy
            this.armor.setFrame(index);
        }else
        {
            //Actualizar el score
            //Calcular el % de drop

            //Eliminar el enemigo
            this.scene.restart();
        }
    }

    

    loadAnimations()
    {
        this.anims.create(
        {
            key:'idle',
            frames:this.anims.generateFrameNumbers('nave',{start:0,end:1}),
            frameRate:10,
            repeat:-1,      
        });
        this.anims.create(
        {
            key:'left',
            frames:this.anims.generateFrameNumbers('nave',{start:2,end:3}),
            frameRate:10,
            repeat:-1,      
        });
        this.anims.create(
        {
            key:'right',
            frames:this.anims.generateFrameNumbers('nave',{start:4,end:5}),
            frameRate:10,
            repeat:-1,      
        });
        this.anims.create(
        {
            key:'idleEnemy',
            frames:this.anims.generateFrameNumbers('enemy',{start:0,end:1}),
            frameRate:10,
            repeat:-1,      
        });
        this.anims.create(
        {
            key:'explosionAnim',
            frames:this.anims.generateFrameNumbers('explosion',{start:0,end:4}),
            frameRate:10,
            repeat:0,
            showOnStart: true,
            hideOnComplete:true
        });
    }

    loadPools()
    {
        //Pool de bullets
        this.bulletPool = this.physics.add.group();

        //Pool de nemyBullets
        this.enemyBulletPool = this.physics.add.group();

        //Pool de enemies
        this.enemyPool = this.physics.add.group();

        //Pool de explosiones
        this.explosionPool = this.add.group();

        //Pool de powerUps
         this.powerUpPool = this.physics.add.group();
    }

    createBullet()
    {
        //Miramos si hay un objeto disponible en la pool
        var _bullet = this.bulletPool.getFirst(false);

        if(!_bullet)
        { // No hay bullets en la pool (disponibles)
            //Creo una bullet
            console.log('create bullet');
            //_bullet = this.add.image(this.nave.x,this.nave.body.top,'bullet');
            //_bullet = new bulletPrefab(this,this.nave.x,this.nave.body.top, 'bullet');
            _bullet = new bulletPrefab(this,this.nave.x,this.nave.body.top);
            _bullet.setOrigin(0.5,1);

            //Meto la bullet en la pool
            this.bulletPool.add(_bullet);
        }else
        { //Si hay bullet disponible en la pool
            console.log('reciclo bullet');

            //Activamos la bullet
            _bullet.setActive(true);

            //Posicionamos la bullet en la nave
            _bullet.body.reset(this.nave.x, this.nave.body.top);
        }
        //Le doy velocidad a la bullet
        _bullet.body.setVelocityY(gamePrefs.BULLET_SPEED);

        //Ejecutar el sonido de disparo
    }

    createEnemyBullet(_enemy)
    {
         if (!_enemy || !_enemy.active) return;

        //Miramos si hay un objeto disponible en la pool
        var _enemyBullet = this.enemyBulletPool.getFirst(false);

        if(!_enemyBullet)
        { // No hay bullets en la pool (disponibles)
            //Creo una bullet
            console.log('create bullet');
            _enemyBullet = new enemyBulletPrefab(this,_enemy.x,_enemy.body.bottom);
            _enemyBullet.setOrigin(0.5,0);

            //Meto la bullet en la pool
            this.enemyBulletPool.add(_enemyBullet);
        }else
        { //Si hay bullet disponible en la pool
            console.log('reciclo bullet');

            //Activamos la bullet
            _enemyBullet.setActive(true);

            //Posicionamos la bullet en la nave
            _enemyBullet.body.reset(_enemy.x, _enemy.body.bottom);
        }
        //Le doy velocidad a la bullet
        _enemyBullet.body.setVelocityY(gamePrefs.ENEMY_BULLET_SPEED);

        //Ejecutar el sonido de disparo
    }

    createEnemy()
    {
        //Miramos si hay un objeto disponible en la pool
        var _enemy = this.enemyPool.getFirst(false);

        var _posX = Phaser.Math.Between(0, config.width -32);
        var _posY = 0;

        if(!_enemy)
        { // No hay enemies en la pool (disponibles)
            //Creo un enemy
            console.log('create enemy');
            _enemy = new enemyPrefab(this,_posX,_posY);
            _enemy.setOrigin(0.5,1);

            //Meto el enemy en la pool
            this.enemyPool.add(_enemy);
        }else
        { //Si hay enemies disponible en la pool
            console.log('reciclo enemy');

            //Activamos el enemy
            _enemy.setActive(true);

            //Posicionamos el enemy en la nave
            _enemy.body.reset(_posX,_posY);
        }
        //Le doy velocidad a al enemy
        _enemy.body.setVelocityY(gamePrefs.ENEMY_SPEED);

        /*this.time.addEvent
        (
            {
                delay:3*1000,
                callback: ()=>{
                    this.enemyPool.getChildren().forEach((enemy) => {
                        if (enemy && enemy.active) 
                        {
                            this.createEnemyBullet(enemy);
                        }
                    });
                },
                callbackScope:this,
                loop:true //repeat: -1
            }
        );
        */
       _enemy.nextShotAt = this.time.now + Phaser.Math.Between(1000, 3000);
    }

    createExplosion(_bullet)
    {
        //Miramos si hay un objeto disponible en la pool
        var _explosion = this.explosionPool.getFirst(false);

        if(!_explosion)
        { // No hay 
            console.log('Create explosion');
            _explosion = new explosionPrefab(this,_bullet.x,_bullet.y, 'explosion');

            //Meto el enemy en la pool
            this.explosionPool.add(_explosion);
            
        }else
        { //Si hay
            console.log('Create explosion');
            _explosion.active = true;
            _explosion.x = _bullet.x;
            _explosion.y = _bullet.y;
            _explosion.anims.play('explosionAnim');

        }
    }

	update()
    {
        this.bg1.tilePositionY -=.25;
        this.bg2.tilePositionY -=1;

         this.enemyPool.getChildren().forEach(enemy => {
        if (enemy.active && this.time.now >= (enemy.nextShotAt || 0)) {
        this.createEnemyBullet(enemy);
        enemy.nextShotAt = this.time.now + 3000;
        }
    });

        if(this.cursores.right.isDown)
        {
            //this.nave.x += gamePrefs.NAVE_SPEED;
            this.nave.body.velocity.x += gamePrefs.NAVE_SPEED;
            this.nave.anims.play('right',true);
        }
        else if(this.cursores.left.isDown)
        {
            //this.nave.x -= gamePrefs.NAVE_SPEED;
            this.nave.body.velocity.x -= gamePrefs.NAVE_SPEED;
            this.nave.anims.play('left',true);
        }
        else
        {
            this.nave.anims.play('idle',true);
        }
        /*
        if(this.cursores.space.isDown)
        {
            this.createBullet();
        }
        */
        
    }
}