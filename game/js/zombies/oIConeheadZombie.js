import { OrnIZombies } from "./OrnIZombies.js";
export var oIConeheadZombie = InheritO(OrnIZombies, {
	EName: "oIConeheadZombie",
	CName: "Conehead Zombie",
	OrnHP: 370,
	Lvl: 2,
	SunNum: 75,
	StandGif: 11,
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
	PicArr: (function () {
		var b = "images/Zombies/ConeheadZombie/";
		var a = "images/Zombies/Zombie/";
		return [
			"images/Card/Zombies/IConeheadZombie.png",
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
		'他的路障头盔，使他两倍坚韧于普通僵尸。<p>韧性：<font color="#CC241D">中</font></p>和其他僵尸一样，路障头僵尸盲目地向前。但某些事物却使他停下脚步，捡起一个交通路障，并固实在自己的脑袋上。是的，他很喜欢参加聚会。',
});
