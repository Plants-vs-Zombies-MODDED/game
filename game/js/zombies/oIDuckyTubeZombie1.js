import { oAquaticZombie } from "./oAquaticZombieBase.js";
export var oIDuckyTubeZombie1 = InheritO(oAquaticZombie, {
	EName: "oIDuckyTubeZombie1",
	CName: "Ducky Tube Zombie",
	beAttackedPointR: 130,
	GetDY() {
		return 5;
	},
	Produce:
		'鸭子救生圈能让僵尸能浮在水面上。<p>韧性：<font color="#CC241D">低</font><br>只在水池Level出现</font></p>只有特定的僵尸才能成为救生圈僵尸。并不是每个僵尸都能胜任的。有些救生圈有点漏气，但他们没能注意到，所以他们离开并放弃了对脑子的渴求。',
	PicArr: (function () {
		var a = "images/Zombies/DuckyTubeZombie1/";
		return [
			"images/Card/Zombies/IDuckyTubeZombie1.png",
			a + "Walk2.gif",
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "Walk2.gif",
			a + "Attack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "Die.gif" + $Random,
		];
	})(),
	AudioArr: ["zombie_entering_water"],
});
