import { oDuckyTubeZombie1 } from "./oDuckyTubeZombie1.js";
export var oWJY1 = InheritO(oDuckyTubeZombie1, {
	EName: "oWJY1",
	CName: "Author Zombie-Water",
	OSpeed: 0.1,
	Speed: 0.1,
	HP: 2e4,
	width: 216,
	height: 164,
	beAttackedPointL: 60,
	beAttackedPointR: 130,
	getShadow(a) {
		return "display:none";
	},
	PicArr: (function () {
		var a = "images/Zombies/WJY/water/";
		return [
			"images/Card/Zombies/DuckyTubeZombie1.png",
			a + "0.gif",
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "1.gif",
			a + "Attack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "Die.gif" + $Random,
		];
	})(),
	AudioArr: ["zombie_entering_water"],
});
