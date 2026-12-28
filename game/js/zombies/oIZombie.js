import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oIZombie = InheritO(OrnNoneZombies, {
	EName: "oIZombie",
	CName: "Zombie",
	StandGif: 9,
	PicArr: (function () {
		var a = "images/Zombies/Zombie/";
		return [
			"images/Card/Zombies/IZombie.png",
			a + "0.gif",
			a + "Zombie.gif",
			a + "ZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "ZombieDie.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "1.gif",
		];
	})(),
	Produce:
		'韧性：<font color="#CC241D">低</font></p>这种僵尸喜爱脑髓，贪婪而不知足。脑髓，脑髓，脑髓，夜以继日地追求着。老而臭的脑髓？腐烂的脑髓？都没关系。僵尸需要它们。',
});
