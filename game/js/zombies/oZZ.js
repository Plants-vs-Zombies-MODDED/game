import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oZZ = InheritO(OrnNoneZombies, {
	EName: "oZZ",
	CName: "Wraith Zombie",
	Lvl: 4,
	HP: 500,
	StandGif: 9,
	OSpeed: 1.5,
	Speed: 1.5,
	width: 216,
	height: 164,
	beAttackedPointL: 60,
	beAttackedPointR: 130,
	getShadow(a) {
		return "display:none";
	},
	BookHandPosition: "35% 15px",
	PicArr: (function () {
		var a = "images/Zombies/wall/ZZ/";
		return [
			"images/Card/Zombies/ZZ.png",
			a + "0.gif",
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "ZombieDie.gif" + $Random,
			"images/Zombies/NewspaperZombie/BoomDie.gif" + $Random,
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Wraith Zombie always reads your texts<br>but never replies, how rude.</font><p>Toughness: <font color="#CC241D">medium</font><br>Special: <font color="#CC241D">projectiles may pass through</font></p>Some ghosts managed to break free,<br>but couldn\'t go to heaven, and can<br>only play tricks in the human world.<br>Since zombies appeared, the wraith has<br>also become excited, as if she found her<br>own kind. However, she is still afraid<br>of light.',
});
