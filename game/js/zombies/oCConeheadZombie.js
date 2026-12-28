import { OrnIZombies } from "./OrnIZombies.js";
export var oCConeheadZombie = InheritO(OrnIZombies, {
	EName: "oCConeheadZombie",
	CName: "Baskethead Zombie",
	OrnHP: 370,
	Lvl: 2,
	SunNum: 75,
	StandGif: 11,
	AlmanacGif: 11,
	BookHandPosition: "35% 80%",
	PicArr: (function () {
		var b = "images/Zombies/wall/ConeheadZombie/";
		var a = "images/Zombies/wall/Zombie/";
		return [
			"images/Card/Zombies/CConeheadZombie.png",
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
	AudioArr: ["plastichit"],
	PlayNormalballAudio() {
		PlaySound2("plastichit");
	},
	Produce:
		'<font color="#28325A">His bamboo basket helmet allows him to<br>take more damage from plants.</font><p>Toughness: <font color="#CC241D">medium</font></p>Baskethead Zombie is a good father who<br>lives a thrifty lifestyle, his favorite<br>activity is chasing behind others asking<br>where brains are on sale.',
});
