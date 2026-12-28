import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oCZombie = InheritO(OrnNoneZombies, {
	EName: "oCZombie",
	CName: "Commoner Zombie",
	StandGif: 9,
	BookHandPosition: "35% 80%",
	PicArr: (function () {
		var a = "images/Zombies/wall/Zombie/";
		return [
			"images/Card/Zombies/CZombie.png",
			a + "0.gif",
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "ZombieDie.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Your ordinary brain eater.</font><p>Toughness: <font color="#CC241D">low</font></p>Does his common-or-garden appearance<br>remind you of Zombie? Yes, he is Zombie\'s<br>distant relative on the journey to the west. Their family are all loyal<br>brain-lovers.',
});
