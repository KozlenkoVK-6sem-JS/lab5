const app = new PIXI.Application({
    width: 800,
    height: 450,
    background: '#000000',
});

document.body.appendChild(app.view);

const rect = new PIXI.Graphics();
rect.beginFill(0xaaffaa);
rect.drawRect(-60, -30, 120, 60);
rect.endFill();

rect.x = app.screen.width / 2;
rect.y = app.screen.height / 2;

app.stage.addChild(rect);

app.ticker.add(() => {
    rect.rotation += 0.05;
});