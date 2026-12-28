import { oDuckyTubeZombie3 } from "./oDuckyTubeZombie3.js";
import { OrnIIZombies } from "./OrnIIZombies.js";
import { oScreenDoorZombie } from "./oScreenDoorZombie.js";
export var oDuckyTubeZombie4 = InheritO(oDuckyTubeZombie3, {
	EName: "oDuckyTubeZombie4",
	CName: "Ducky Tube Screen Door Zombie",
	PicArr: (function () {
		var b = "images/Zombies/DuckyTubeZombie4/";
		var a = "images/Zombies/DuckyTubeZombie1/";
		return [
			"images/Card/Zombies/DuckyTubeZombie1.png",
			b + "0.gif",
			b + "Walk1.gif",
			b + "Walk2.gif",
			b + "1.gif",
			b + "Attack.gif",
			"images/Zombies/Zombie/ZombieHead.gif" + $Random,
			a + "Die.gif" + $Random,
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "Attack.gif",
		];
	})(),
	getHit: OrnIIZombies.prototype.getHit,
	getHit0: oScreenDoorZombie.prototype.getHit0,
	getHit1: OrnIIZombies.prototype.getHit1,
	getHit2: OrnIIZombies.prototype.getHit2,
	getHit3: OrnIIZombies.prototype.getHit3,
	getSnowPea: oScreenDoorZombie.prototype.getSnowPea,
	CheckOrnHP: oScreenDoorZombie.prototype.CheckOrnHP,
});
