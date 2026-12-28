import { oFootballZombie } from "./oFootballZombie.js";
export var oHeiFootballZombie = InheritO(oFootballZombie, {
	EName: "oHeiFootballZombie",
	CName: "Giga-Football Zombie",
	OrnHP: 2800,
	Lvl: 3,
	StandGif: 11,
	width: 154,
	height: 160,
	OSpeed: 3.3,
	Speed: 3.3,
	beAttackedPointL: 40,
	beAttackedPointR: 134,
	BookHandPosition: "68% 69%",
	PicArr: (function () {
		var a = "images/Zombies/HeiFootballZombie/";
		return [
			"images/Card/Zombies/HeiFootballZombie.png",
			a + "0.gif",
			a + "FootballZombie.gif",
			a + "Attack.gif",
			a + "LostHead.gif",
			a + "LostHeadAttack.gif",
			"images/Zombies/Zombie/ZombieHead.gif" + $Random,
			a + "Die.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "OrnLost.gif",
			a + "OrnLostAttack.gif",
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Giga-Football Zombie makes the big plays.</font><p>Toughness: <font color="#CC241D">extremely high</font><br>Speed: <font color="#CC241D">fast</font><br>Weakness: <font color="#CC241D">chomper and magnet-shroom</font></p>He dresses in a low-key and dim fashion; He is the leading person of the field of zombie football, delivering both offensively and defensively even better. Yet he also has no idea what a football is.',
});
