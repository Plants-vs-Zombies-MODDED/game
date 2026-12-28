import { oConeheadZombie } from "./oConeheadZombie.js";
export var oFootballZombie = InheritO(oConeheadZombie, {
	EName: "oFootballZombie",
	CName: "Football Zombie",
	OrnHP: 1400,
	Lvl: 3,
	SunNum: 175,
	StandGif: 11,
	width: 154,
	height: 160,
	OSpeed: 3.2,
	Speed: 3.2,
	beAttackedPointL: 40,
	beAttackedPointR: 134,
	PlayNormalballAudio() {
		PlaySound2("plastichit");
	},
	BookHandPosition: "71% 70%",
	PicArr: (function () {
		var a = "images/Zombies/FootballZombie/";
		return [
			"images/Card/Zombies/FootballZombie.png",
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
	getShadow(a) {
		return "left:" + (a.beAttackedPointL + 15) + "px;top:" + (a.height - 22) + "px";
	},
	Produce:
		'<font color="#28325A">Football Zombie makes the big plays.</font><p>Toughness: <font color="#CC241D">very high</font><br>Speed: <font color="#CC241D">fast</font><br>Weakness: <font color="#CC241D">magnet-shroom</font></p>Football Zombie gives 110 percent whenever<br>he\'s on the field. He\'s a team player who <br>delivers both offensively and defensively.<br>He has no idea what a football is.',
});
