import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oIImp = InheritO(OrnNoneZombies, {
	EName: "oIImp",
	CName: "Imp",
	HP: 270,
	Lvl: 4,
	StandGif: 9,
	OSpeed: 1.64,
	Speed: 1.4,
	PicArr: (function () {
		var a = "images/Zombies/Imp/";
		return [
			"images/Card/Zombies/IImp.png",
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
		'小鬼僵尸会快速突破你的防线。</p><p>韧性：<font color="#CC241D">低</font><br>其实小鬼僵尸天生就能跑的很快，一些懒惰的小鬼僵尸喜欢粘着巨人僵尸，但是一些勤奋的，就会经常出门成群的跑马拉松。',
});
