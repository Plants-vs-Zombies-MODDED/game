import { oFootballZombie } from "./oFootballZombie.js";
export var oCFootballZombie = InheritO(oFootballZombie, {
	EName: "oCFootballZombie",
	CName: "元帅僵尸",
	PicArr: (function () {
		var a = "images/Zombies/wall/FootballZombie/";
		return [
			"images/Card/Zombies/FootballZombie.png",
			a + "0.gif",
			a + "FootballZombie.gif",
			a + "Attack.gif",
			a + "LostHead.gif",
			a + "LostHeadAttack.gif",
			"images/Zombies/Zombie/ZombieHead.gif" + $Random,
			a + "Die.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "OrnLost.gif",
			a + "OrnLostAttack.gif",
			a + "1.gif",
		];
	})(),
	Produce: "",
});
