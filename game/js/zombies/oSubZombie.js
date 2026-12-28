import { oSnorkelZombie } from "./oSnorkelZombie.js";
export var oSubZombie = InheritO(oSnorkelZombie, {
	EName: "oSubZombie",
	CName: "Submarine Zombie",
	HP: "450",
	OSpeed: 0.9,
	Speed: 0.9,
	width: 464,
	height: 364,
	beAttackedPointL: 140,
	beAttackedPointR: 290,
	BookHandBack: "Pool",
	BookHandPosition: "12% 60%",
	Produce:
		'<font color="#28325A">A powerful mechanical submarine that<br>can dodge most attacks in water.</font><p>Toughness: <font color="#CC241D">extremely high</font><br>Special: <font color="#CC241D">submerges to avoid attacks</font><br><font color="#0ca1db">Only appears in the pool</font></p>This is an invincible submarine created by<br>the Author Zombie itself. Do not try to<br>destroy it. Its fierce attack will only<br>make your plants die faster!',
	PicArr: (function () {
		var a = "images/Zombies/SubZombie/";
		return [
			"images/Card/Zombies/SubZombie.png",
			a + "0.gif",
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "1.gif",
			a + "Attack.gif",
			a + "Head.gif" + $Random,
			a + "Die.gif" + $Random,
			a + "Jump.gif" + $Random,
			a + "Risk.gif" + $Random,
			a + "Sink.gif" + $Random,
		];
	})(),
});
