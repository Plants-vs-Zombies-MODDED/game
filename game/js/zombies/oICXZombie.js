import { oZombie } from "./oZombie.js";
export var oICXZombie = InheritO(oZombie, {
	EName: "oICXZombie",
	CName: "Tortoise Zombie",
	Lvl: 4,
	SunNum: 300,
	HP: 1300,
	OSpeed: 0.64,
	Speed: 0.64,
	width: 216,
	height: 164,
	beAttackedPointL: 60,
	beAttackedPointR: 130,
	PicArr: (function () {
		var a = "images/Zombies/CX/";
		return [
			"images/Card/Zombies/ICX.png",
			a + "0.gif",
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "ZombieDie.gif" + $Random,
			"images/Zombies/NewspaperZombie/BoomDie.gif" + $Random,
			a + "1.gif",
		];
	})(),
	Produce:
		'他坚硬的龟壳能减小大部分伤害。<p>韧性：<font color="#CC241D">很高</font><br>弱点：<font color="#CC241D">海星果</font></p>为了爬进与自己身形不符的龟壳，他不惜舍弃作为僵尸的尊严，最终在第一百次尝试之后成功把自己挤进了龟壳，再也出不来啦。',
});
