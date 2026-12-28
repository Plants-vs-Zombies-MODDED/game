import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oImp = InheritO(OrnNoneZombies, {
	EName: "oImp",
	CName: "Imp",
	HP: 270,
	Lvl: 4,
	StandGif: 9,
	OSpeed: 1.4,
	Speed: 1.4,
	BookHandPosition: "35% 85%",
	PicArr: (function () {
		var a = "images/Zombies/Imp/";
		return [
			"images/Card/Zombies/Imp.png",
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
		'<font color="#28325A">Imps are tiny zombies hurled by<br>Gargantuar deep into your defenses.</font><p>Toughness: <font color="#CC241D">low</font></p>Imp may be small, but he\'s wiry. He\'s<br>proficient in zombie judo, zombie karate<br>and zombie bare-knuckle brawling. He also<br>plays the melodica.',
});
