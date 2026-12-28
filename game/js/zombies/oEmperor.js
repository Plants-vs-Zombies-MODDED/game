import { oCZombie } from "./oCZombie.js";
export var oEmperor = InheritO(oCZombie, {
	EName: "oEmperor",
	CName: "Emperor Zombot",
	HP: 15e3,
	width: 464,
	height: 364,
	beAttackedPointL: 140,
	beAttackedPointR: 290,
	OSpeed: 1,
	Speed: 1,
	Attack: 3600,
	BookHandPosition: "25% 45%",
	PlayNormalballAudio() {
		PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
	},
	PicArr: (function () {
		var a = "images/Zombies/wall/Emperor/";
		return [
			"images/Card/Zombies/Emperor.png",
			a + "0.gif",
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			"images/Zombies/Imp/ZombieHead.gif" + $Random,
			a + "ZombieDie.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Isn\'t the emperor\'s zombie form<br>magnificent?</font><p>Toughness: <font color="#CC241D">very high</font><br>Speed: <font color="#CC241D">slow</font></p>The emperor dreamed of immortality!<br>After becoming a zombie and eating<br>three plates of brains a day, he somehow<br>actually achieved immortaility! He<br>patiently sits on top of the endless<br>Great wall hunting for brains...',
});
