import { oZombie } from "./oZombie.js";
export var oPeaZombie = InheritO(oZombie, {
	EName: "oPeaZombie",
	CName: "Peashooter Zombie",
	HeadPosition: [
		{ x: 82, y: 30, width: 40, height: 40 },
		{ x: 82, y: 30, width: 40, height: 40 },
	],
	PicArr: (function () {
		var a = "images/Zombies/Zombie/";
		return [
			"images/Card/Zombies/Zombie.png",
			a + "0.gif",
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			"images/Zombies/Zombie/ZombieLostHead.gif",
			"images/Zombies/Zombie/ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif",
			"images/Zombies/Zombie/ZombieDie.gif",
			"images/Zombies/BoomDie.gif",
			a + "1.gif",
		];
	})(),
	Produce: "peashootr",
});
