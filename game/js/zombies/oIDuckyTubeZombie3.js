import { oDuckyTubeZombie2 } from "./oDuckyTubeZombie2.js";
export var oIDuckyTubeZombie3 = InheritO(oDuckyTubeZombie2, {
	EName: "oIDuckyTubeZombie3",
	CName: "Ducky Tube Buckethead Zombie",
	OrnHP: 1100,
	Lvl: 3,
	SunNum: 125,
	PlayNormalballAudio() {
		PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
	},
	AudioArr: ["shieldhit", "shieldhit2", "zombie_entering_water"],
	PicArr: (function () {
		var b = "images/Zombies/DuckyTubeZombie3/";
		var a = "images/Zombies/DuckyTubeZombie1/";
		return [
			"images/Card/Zombies/IDuckyTubeZombie3.png",
			b + "Walk2.gif",
			b + "Walk1.gif",
			b + "Walk2.gif",
			b + "Walk2.gif",
			b + "Attack.gif",
			"images/Zombies/Zombie/ZombieHead.gif" + $Random,
			a + "Die.gif" + $Random,
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "Attack.gif",
		];
	})(),
});
