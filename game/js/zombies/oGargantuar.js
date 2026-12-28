import { OrnIZombies } from "./OrnIZombies.js";
export var oGargantuar = InheritO(OrnIZombies, {
	EName: "oGargantuar",
	CName: "Gargantuar",
	OrnHP: 2000,
	HP: 1000,
	Lvl: 2,
	width: 390,
	height: 275,
	beAttackedPointL: 150,
	beAttackedPointR: 300,
	SunNum: 300,
	StandGif: 11,
	AlmanacGif: 11,
	Attack: 1800,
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
		var a = "images/Zombies/Gargantuar/";
		return [
			"images/Card/Zombies/Gargantuar.png",
			a + "0.png",
			a + "Walk.webp",
			a + "Attack.webp",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "Death.webp" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "WalkNoImp.webp",
			a + "Attack.webp",
			a + "Idle.webp",
		];
	})(),
	AudioArr: ["plastichit"],
	GetDX() {
		return -200;
	},
	getShadow(a) {
		return "left:200px;top:250px";
	},
	Produce:
		'他的路障头盔，使他两倍坚韧于普通僵尸。<p>韧性：<font color="#CC241D">中</font></p>和其他僵尸一样，路障头僵尸盲目地向前。但某些事物却使他停下脚步，捡起一个交通路障，并固实在自己的脑袋上。是的，他很喜欢参加聚会。',
});
