import { OrnIZombies } from "./OrnIZombies.js";
export var oConeheadZombie = InheritO(OrnIZombies, {
	EName: "oConeheadZombie",
	CName: "Conehead Zombie",
	OrnHP: 370,
	Lvl: 2,
	SunNum: 75,
	StandGif: 11,
	AlmanacGif: 11,
	BookHandPosition: "35% 70%",
	PicArr: (function () {
		var b = "images/Zombies/ConeheadZombie/";
		var a = "images/Zombies/Zombie/";
		return [
			"images/Card/Zombies/ConeheadZombie.png",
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
		'<font color="#28325A">His traffic cone headpiece makes him<br>twice as tough as normal zombies.</font><p>Toughness: <font color="#CC241D">medium</font></p>Conehead Zombie shuffled mindlessly<br>forward like every other zombie. But<br>something made him stop, made him pick up<br>a traffic cone and stick it on his head.<br>Oh yeah. He likes to party.',
});
