import { oZombie } from "./oZombie.js";
export var oCXZombie = InheritO(oZombie, {
	EName: "oCXZombie",
	CName: "Tortoise Zombie",
	Lvl: 4,
	HP: 1300,
	OSpeed: 0.5,
	Speed: 0.5,
	width: 216,
	height: 164,
	beAttackedPointL: 60,
	beAttackedPointR: 130,
	BookHandPosition: "85% 77%",
	PicArr: (function () {
		var a = "images/Zombies/CX/";
		return [
			"images/Card/Zombies/CX.png",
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
		'<font color="#28325A">Tortoise Zombie\'s hard shell reduces most damage.</font><p>Toughness: <font color="#CC241D">very high</font><br>Weakness: <font color="#CC241D">sea starfruit</font></font></p>In order to get into the shell that<br>doesn\'t suit him at all, he abandoned his<br>dignity as a zombie and learnt how to<br>crawl like a tortoise. After 100 tries, he<br>finally squeezed himself into the shell and<br>could never get out.',
});
