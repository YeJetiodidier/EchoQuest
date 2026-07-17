import Phaser from 'phaser';

export default class TrashGameScene extends Phaser.Scene {
  constructor() {
    super('TrashGameScene');
  }

  init(data) {
    // Callback functions passed from React
    this.onWin = data.onWin;
    this.onLose = data.onLose;
    this.onScoreChange = data.onScoreChange;
    this.onHeartsChange = data.onHeartsChange;
  }

  preload() {
    // We will use emojis and shapes, so no external assets are required!
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;

    // Game stats
    this.hearts = 3;
    this.score = 0;
    this.totalItems = 5;

    // Background gradient overlay
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0f172a, 0x0f172a, 0x1e3a8a, 0x1e3a8a, 1);
    bg.fillRect(0, 0, width, height);

    // Forest vibes - light green grass at bottom
    const grass = this.add.graphics();
    grass.fillStyle(0x047857, 1);
    grass.fillRoundedRect(-50, height - 120, width + 100, 160, 40);

    // Instructions
    this.add.text(width / 2, 40, 'Mission: Sort the Trash!', {
      fontSize: '28px',
      color: '#fbbf24',
      fontStyle: 'bold',
      fontFamily: 'monospace'
    }).setOrigin(0.5);

    this.add.text(width / 2, 80, 'Drag the trash items into the correct bins', {
      fontSize: '16px',
      color: '#94a3b8',
      fontStyle: 'bold',
      fontFamily: 'monospace'
    }).setOrigin(0.5);

    // Define Bins: Recycle (Blue), Compost (Green), Trash (Red)
    const binWidth = 160;
    const binHeight = 160;
    const binsY = height - 130;

    const bins = [
      {
        id: 'recycle',
        name: 'Recycle',
        color: 0x2563eb,
        textColor: '#93c5fd',
        x: width * 0.25,
        emoji: '🔵 Recycle',
        accepts: ['🧴', '🥫', '🫙']
      },
      {
        id: 'compost',
        name: 'Compost',
        color: 0x16a34a,
        textColor: '#86efac',
        x: width * 0.5,
        emoji: '🟢 Compost',
        accepts: ['🍌', '🍎']
      },
      {
        id: 'trash',
        name: 'Trash',
        color: 0xdc2626,
        textColor: '#fca5a5',
        x: width * 0.75,
        emoji: '🔴 Trash',
        accepts: ['🔋', '📄']
      }
    ];

    this.binZones = [];

    bins.forEach((bin) => {
      // Draw Bin container shadow / backing
      const binBg = this.add.graphics();
      binBg.fillStyle(bin.color, 0.2);
      binBg.lineStyle(4, bin.color, 1);
      binBg.fillRoundedRect(bin.x - binWidth / 2, binsY, binWidth, binHeight, 16);
      binBg.strokeRoundedRect(bin.x - binWidth / 2, binsY, binWidth, binHeight, 16);

      // Label
      this.add.text(bin.x, binsY + 30, bin.name.toUpperCase(), {
        fontSize: '18px',
        color: bin.textColor,
        fontStyle: '900',
        fontFamily: 'monospace'
      }).setOrigin(0.5);

      this.add.text(bin.x, binsY + binHeight - 40, bin.emoji, {
        fontSize: '20px',
        color: '#ffffff',
        fontFamily: 'monospace'
      }).setOrigin(0.5);

      // Create a physics-like overlap zone
      const zone = this.add.zone(bin.x, binsY + binHeight/2, binWidth, binHeight).setRectangleDropZone(binWidth, binHeight);
      zone.setData('binConfig', bin);
      this.binZones.push(zone);
    });

    // Trash Items to Sort
    const itemsData = [
      { emoji: '🧴', category: 'recycle', name: 'Plastic Bottle' },
      { emoji: '🍌', category: 'compost', name: 'Banana Peel' },
      { emoji: '🔋', category: 'trash', name: 'Dead Battery' },
      { emoji: '🥫', category: 'recycle', name: 'Soda Can' },
      { emoji: '🍎', category: 'compost', name: 'Apple Core' }
    ];

    this.items = [];

    // Spawn items floating at top
    itemsData.forEach((item, index) => {
      const startX = width * 0.15 + (index * ((width * 0.7) / (itemsData.length - 1)));
      const startY = 160 + (Math.sin(index) * 25);

      // Create graphical backing circle
      const itemContainer = this.add.container(startX, startY);

      const circle = this.add.ellipse(0, 0, 70, 70, 0x1e293b).setStrokeStyle(3, 0x475569);
      const text = this.add.text(0, -5, item.emoji, {
        fontSize: '36px',
        fontFamily: 'Arial'
      }).setOrigin(0.5);

      const nameLabel = this.add.text(0, 42, item.name, {
        fontSize: '10px',
        color: '#cbd5e1',
        fontFamily: 'monospace'
      }).setOrigin(0.5);

      itemContainer.add([circle, text, nameLabel]);
      itemContainer.setSize(80, 80);
      itemContainer.setInteractive({ draggable: true });
      
      // Store item metadata
      itemContainer.setData('data', item);
      itemContainer.setData('homeX', startX);
      itemContainer.setData('homeY', startY);

      this.items.push(itemContainer);
    });

    // Handle Drag Events
    this.input.on('dragstart', (pointer, gameObject) => {
      this.children.bringToTop(gameObject);
      gameObject.setScale(1.1);
      // Visual feedback on circle border
      gameObject.list[0].setStrokeStyle(4, 0x38bdf8);
    });

    this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
      gameObject.x = dragX;
      gameObject.y = dragY;
    });

    this.input.on('dragend', (pointer, gameObject, dropped) => {
      gameObject.setScale(1.0);
      gameObject.list[0].setStrokeStyle(3, 0x475569);

      if (!dropped) {
        // Return to home position
        this.tweens.add({
          targets: gameObject,
          x: gameObject.getData('homeX'),
          y: gameObject.getData('homeY'),
          duration: 200,
          ease: 'Power2'
        });
      }
    });

    // Handle Drag Drop onto Bin Zones
    this.input.on('drop', (pointer, gameObject, dropZone) => {
      const binConfig = dropZone.getData('binConfig');
      const itemConfig = gameObject.getData('data');

      // Check classification match
      if (itemConfig.category === binConfig.id) {
        // Correct Sort!
        this.score++;
        if (this.onScoreChange) this.onScoreChange(this.score);

        // Flash screen green slightly
        this.flashCamera(0x10b981);

        // Disappear animation
        this.tweens.add({
          targets: gameObject,
          scale: 0,
          alpha: 0,
          duration: 250,
          onComplete: () => {
            gameObject.destroy();
            this.checkGameCompletion();
          }
        });
      } else {
        // Incorrect Sort!
        this.hearts--;
        if (this.onHeartsChange) this.onHeartsChange(this.hearts);

        // Flash screen red
        this.flashCamera(0xef4444);

        // Shake animation and reset position
        this.tweens.add({
          targets: gameObject,
          x: gameObject.x + 10,
          duration: 50,
          yoyo: true,
          repeat: 3,
          onComplete: () => {
            this.tweens.add({
              targets: gameObject,
              x: gameObject.getData('homeX'),
              y: gameObject.getData('homeY'),
              duration: 200,
              ease: 'Power2'
            });
          }
        });

        // Check lose condition
        if (this.hearts <= 0) {
          if (this.onLose) this.onLose();
        }
      }
    });
  }

  flashCamera(color) {
    this.cameras.main.flash(150, (color >> 16) & 0xff, (color >> 8) & 0xff, color & 0xff);
  }

  checkGameCompletion() {
    // Verify count of active items remaining
    const remaining = this.items.filter(item => item.active && item.alpha > 0);
    if (remaining.length === 0 && this.hearts > 0) {
      if (this.onWin) this.onWin();
    }
  }

  update() {
    // Add nice float animation to remaining items
    this.items.forEach((item, index) => {
      if (item.active && !item.input.isDragged) {
        item.y += Math.sin(this.time.now / 400 + index) * 0.15;
      }
    });
  }
}
