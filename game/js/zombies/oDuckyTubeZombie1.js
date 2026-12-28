import { oAquaticZombie } from "./oAquaticZombieBase.js";
export var oDuckyTubeZombie1 = InheritO(oAquaticZombie, {
	EName: "oDuckyTubeZombie1",
	CName: "Ducky Tube Zombie",
	beAttackedPointR: 130,
	GetDY() {
		return 5;
	},
	Produce:
		'<font color="#28325A">The ducky tube allows this zombie to float<br>on water.</font><p>Toughness: <font color="#CC241D">low</font><br><font color="#0ca1db">Only appears in the pool</font></p>It takes a certain kind of zombie to be a<br>Ducky Tuber. Not every zombie can handle<br>it. Some crack. They can\'t take it. They<br>walk away and give up on brains forever.',
	AlmanacGif: 1,
	BookHandPosition: "34% 81%",
	PicArr: (function () {
		var a = "images/Zombies/DuckyTubeZombie1/";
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
