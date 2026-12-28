import { oZombie } from "./oZombie.js";
export var oMustacheZombie = InheritO(oZombie, {
	EName: "oMustacheZombie",
	CName: "Mustache Zombie",
	HP: 540,
	Produce:
		'<font color="#28325A">A mysterious zombie that appears in the<br>Evergreen Tower.</font><p>Toughness: <font color="#CC241D">high</font></p>"Ginger gets spicier with age" is a saying<br>that also exists in the zombie world.<br>Thus, some old zombies have also<br>gone to the battlefield.',
	PicArr: (function () {
		var a = "images/Zombies/Zombie/";
		var b = "images/Zombies/MustacheZombie/";
		return [
			"images/Card/Zombies/MustacheZombie.png",
			b + "0.gif",
			b + "Zombie.gif",
			b + "ZombieAttack.gif",
			a + "ZombieLostHead.gif",
			a + "ZombieLostHeadAttack.gif",
			a + "ZombieHead.gif" + $Random,
			a + "ZombieDie.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			b + "1.gif",
		];
	})(),
});
