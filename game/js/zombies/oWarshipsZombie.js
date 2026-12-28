import { oDuckyTubeZombie1 } from "./oDuckyTubeZombie1.js";
export var oWarshipsZombie = InheritO(oDuckyTubeZombie1, {
	EName: "oWarshipsZombie",
	CName: "Zombie Warship",
	HP: "5000",
	OSpeed: 0.1,
	Speed: 0.1,
	width: 464,
	height: 364,
	beAttackedPointL: 140,
	beAttackedPointR: 290,
	Attack: 550,
	BookHandBack: "Water",
	BookHandPosition: "0% 80%",
	getShadow(a) {
		return "display:none";
	},
	Produce:
		'<font color="#28325A">These zombies row their boat gently<br>down the stream.</font><p>Toughness: <font color="#CC241D">low</font><br><font color="#0ca1db">Only appears in the pool</font></p>You must be curious what it\'s like for the<br>three zombies on the warship to be hiding<br>in the water, watching their companions<br>fall into the sea, but none of that<br>matters: "Brains!".',
	PicArr: (function () {
		var a = "images/Zombies/WarshipsZombie/";
		return [
			"images/Card/Zombies/WarshipsZombie.png",
			a + "0.gif",
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "1.gif",
			a + "Attack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "Die.gif" + $Random,
		];
	})(),
});
