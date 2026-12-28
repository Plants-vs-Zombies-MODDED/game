import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oXBZombie = InheritO(OrnNoneZombies, {
	EName: "oXBZombie",
	CName: "Lobsterhead Jogger Zombie",
	Lvl: 4,
	StandGif: 9,
	OSpeed: 3.2,
	Speed: 3.2,
	BookHandPosition: "57% 91%",
	PicArr: (function () {
		var a = "images/Zombies/XB/";
		return [
			"images/Card/Zombies/XB.png",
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
		'<font color="#28325A">Its streamlined shrimp head gives it a<br>speed twice as fast as other zombies.</font><p>Toughness: <font color="#CC241D">low</font></p>Having floated at the bottom of the sea<br>for a long time, he developed the illusion<br>that he could fly. He firmly believes that<br>wearing a lobster on his head will allow him<br>to fly farther and higher.',
});
