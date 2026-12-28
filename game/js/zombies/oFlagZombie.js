import { oZombie } from "./oZombie.js";
export var oFlagZombie = InheritO(oZombie, {
	PicArr: (function () {
		var a = "images/Zombies/FlagZombie/";
		return [
			"images/Card/Zombies/FlagZombie.png",
			a + "0.gif",
			a + "FlagZombie.gif",
			a + "FlagZombieAttack.gif",
			a + "FlagZombieLostHead.gif",
			a + "FlagZombieLostHeadAttack.gif",
			"images/Zombies/Zombie/ZombieHead.gif" + $Random,
			"images/Zombies/Zombie/ZombieDie.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "1.gif",
		];
	})(),
	EName: "oFlagZombie",
	CName: "Flag Zombie",
	OSpeed: 2.2,
	Speed: 2.2,
	beAttackedPointR: 101,
	AlmanacGif: 1,
	Produce:
		'<font color="#28325A">Flag Zombie marks the arrival of a huge<br>pile or "wave" of zombies.</font><p>Toughness: <font color="#CC241D">low</font></p>Make no mistake, Flag Zombie loves brains.<br>But somewhere down the line he also picked<br>up a fascination with flags. Maybe it\'s<br>because the flags always have brains on<br>them. Hard to say.',
});
