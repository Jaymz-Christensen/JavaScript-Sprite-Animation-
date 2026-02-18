var canvas, context;

// GameObject constructor
function GameObject(spritesheet, x, y, width, height, timePerFrame, numberOfFrames) {

    this.spritesheet = spritesheet;
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.timePerFrame = timePerFrame;
    this.numberOfFrames = numberOfFrames || 1;

    this.frameIndex = 0;
    this.lastUpdate = Date.now();

    // Update animation frame
    this.update = function () {

        if (Date.now() - this.lastUpdate >= this.timePerFrame) {

            this.frameIndex++;

            if (this.frameIndex >= this.numberOfFrames) {
                this.frameIndex = 0;
            }

            this.lastUpdate = Date.now();
        }
    };

    // Draw sprite
    this.draw = function (context) {

        context.drawImage(
            this.spritesheet,

            // Source position in spritesheet
            this.frameIndex * (this.width / this.numberOfFrames),
            0,
            this.width / this.numberOfFrames,
            this.height,

            // Destination on canvas
            this.x,
            this.y,
            this.width / this.numberOfFrames,
            this.height
        );
    };
}


// ---------- HERO ----------
var hero;
var heroSpritesheet = new Image();
heroSpritesheet.src = "heroSpritesheet.png";


// ---------- GAME LOOP ----------
function loop() {

    update();
    draw();

    requestAnimationFrame(loop);
}


// Update objects
function update() {
    hero.update();
}


// Draw objects
function draw() {

    // Clear canvas (VERY IMPORTANT)
    context.clearRect(0, 0, canvas.width, canvas.height);

    hero.draw(context);
}


// ---------- LOAD ----------
window.onload = function () {

    canvas = document.getElementById("canvasHolder");
    context = canvas.getContext("2d");

    hero = new GameObject(
        heroSpritesheet,
        0,
        0,
        1536,
        256,
        90,
        6
    );

    loop();
};
