import { oConeheadZombie } from "./oConeheadZombie.js";
export var oLionDanceZombie = InheritO(oConeheadZombie, {
	EName: "oLionDanceZombie",
	CName: "Lion Dancer Zombie",
	HP: 370,
	OrnHP: 1100,
	Speed: 4.8,
	Attack: 550,
	width: 216,
	height: 164,
	beAttackedPointL: 60,
	beAttackedPointR: 130,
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
	BookHandPosition: "100% 70%",
	PicArr: (function () {
		var b = "images/Zombies/LionDanceZombie/";
		var a = "images/Zombies/LionDanceZombie/";
		return [
			"images/Card/Zombies/LionDanceZombie.png",
			b + "0.gif",
			b + "ConeheadZombie.gif",
			b + "ConeheadZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "ZombieDie.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			b + "1.gif",
		];
	})(),
	Produce: '<font color="#28325A">(not documented yet)</font>',
});
