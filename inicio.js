class Inicio extends Phaser.Scene{

constructor(){
super("Inicio");
}

preload(){
    this.load.image("fondo","fondo.png");
    this.load.image("bird","pajaro.png");
    this.load.image("piso","piso.png")
    this.load.image("pipe","pila.png");
    this.load.image("play","play.png"); 
}

create(){

this.add.image(this.scale.width / 2,this.scale.height / 2 ,"fondo")
.setDisplaySize(this.scale.width,this.scale.height);

this.add.text(120,100,"Ghost",{
    fontSize:"40px",
    fill:"#ffffff",
        fontStyle: "bold",
        stroke: "#000000",
        strokeThickness: 6,
   
});

    let boton = this.add.image(
        this.scale.width / 2,
        this.scale.height / 2 + 200,
        "play"
    ).setOrigin(0.5);

    boton.setInteractive();
    boton.on("pointerdown", () => {
        this.scene.start("Juego");
    });
}
}