import { oEunZombie } from "./oEunZombie.js";
export var oWJY = InheritO(oEunZombie, {
	EName: "oWJY",
	CName: "Author Zombie",
	HP: 17e3,
	OrnHP: 1e4,
	lvl: 8,
	OSpeed: 0.3,
	Speed: 0.3,
	Attack: 550,
	LostPaperSpeed: 1.5,
	AlmanacGif: 14,
	PicArr: (function () {
		var a = "images/Zombies/WJY/";
		return [
			"images/Card/Zombies/WJY.png",
			a + "0.gif",
			a + "HeadWalk1.gif",
			a + "HeadAttack1.gif",
			a + "LostHeadWalk1.gif",
			a + "LostHeadAttack1.gif",
			a + "HeadWalk0.gif",
			a + "HeadAttack0.gif",
			a + "LostHeadWalk0.gif",
			a + "LostHeadAttack0.gif",
			a + "Head.gif" + $Random,
			a + "Die.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "LostNewspaper.gif",
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">The new generation of Dr. Zombie King<br>makes his entrance.</font><p>Toughness: <font color="#CC241D">immortal</font></p>"Hey! How did you end up in the game?"<br>	Well, it\'s all thanks to a guy named Yan Qilun.',
});
