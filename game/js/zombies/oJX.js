import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oJX = InheritO(OrnNoneZombies, {
	EName: "oJX",
	CName: "Crab Imp",
	HP: 275,
	Lvl: 4,
	StandGif: 9,
	OSpeed: 1.2,
	Speed: 1.4,
	Attack: 120,
	BookHandPosition: "33% 82%",
	PicArr: (function () {
		var a = "images/Zombies/JX/";
		return [
			"images/Card/Zombies/JX.png",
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
		'<font color="#28325A">Is this really what Imps have evolved to?<br>Really? Crabs?</font><p>Toughness: <font color="#CC241D">medium</font></p>Short as he is, he likes this scavenged<br>crab shell, and the V-shaped crab claws<br>make him excited, so much so that he<br>forgets his disadvantage in height.',
});
