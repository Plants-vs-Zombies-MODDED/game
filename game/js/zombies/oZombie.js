import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oZombie = InheritO(OrnNoneZombies, {
	EName: "oZombie",
	CName: "Zombie",
	StandGif: 9,
	HeadPosition: [
		{
			x: 82,
			y: 30,
			width: 40,
			height: 40,
		},
		{
			x: 82,
			y: 30,
			width: 40,
			height: 40,
		},
	],
	BookHandPosition: "35% 70%",
	PicArr: (function () {
		var a = "images/Zombies/Zombie/";
		return [
			"images/Card/Zombies/Zombie.png",
			a + "0.gif",
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif",
			a + "ZombieDie.gif",
			"images/Zombies/BoomDie.gif",
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Regular Garden-variety Zombie</font><p>Toughness: <font color="#CC241D">low</font></p>This zombie loves brains. Can\'t get<br>enough. Brains, brains, brains, day in and<br>night out. Old and stinky brains? Rotten<br>brains? Brains clearly past their prime?<br>Doesn\'t matter. Regular zombie wants \'em.',
});
