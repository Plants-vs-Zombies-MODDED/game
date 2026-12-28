import { oConeheadZombie } from "./oConeheadZombie.js";
export var oIFootballZombie = InheritO(oConeheadZombie, {
	EName: "oIFootballZombie",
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
	PicArr: (function () {
		var a = "images/Zombies/FootballZombie/";
		return [
			"images/Card/Zombies/IFootballZombie.png",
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
		'橄榄球僵尸的表演秀。<p>韧性：<font color="#CC241D">极高</font><br>速度：<font color="#CC241D">快</font></p>在球场上，橄榄球僵尸表现出110%的激情，他进攻防守样样在行。虽然他完全不知道橄榄球是什么。',
});
