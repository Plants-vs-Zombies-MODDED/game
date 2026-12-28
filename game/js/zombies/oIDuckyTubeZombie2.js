import { oDuckyTubeZombie1 } from "./oDuckyTubeZombie1.js";
import { OrnIZombies } from "./OrnIZombies.js";
export var oIDuckyTubeZombie2 = InheritO(oDuckyTubeZombie1, {
	EName: "oIDuckyTubeZombie2",
	CName: "Ducky Tube Conehead Zombie",
	OrnHP: 370,
	Lvl: 2,
	SunNum: 75,
	CanDisplay: 0,
	OrnLostNormalGif: 9,
	OrnLostAttackGif: 10,
	PlayNormalballAudio() {
		PlaySound2("plastichit");
	},
	PicArr: (function () {
		var b = "images/Zombies/DuckyTubeZombie2/";
		var a = "images/Zombies/DuckyTubeZombie1/";
		return [
			"images/Card/Zombies/IDuckyTubeZombie2.png",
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
	AudioArr: ["plastichit", "zombie_entering_water"],
	getHit: OrnIZombies.prototype.getHit,
	getHit0: OrnIZombies.prototype.getHit0,
	getHit1: OrnIZombies.prototype.getHit1,
	getHit2: OrnIZombies.prototype.getHit2,
	getHit3: OrnIZombies.prototype.getHit3,
});
