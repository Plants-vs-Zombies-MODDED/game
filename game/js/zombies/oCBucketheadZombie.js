import { oCConeheadZombie } from "./oCConeheadZombie.js";
export var oCBucketheadZombie = InheritO(
	oCConeheadZombie,
	{
		EName: "oCBucketheadZombie",
		CName: "Beggar Zombie",
		OrnHP: 1100,
		Lvl: 3,
		SunNum: 125,

		PlayNormalballAudio() {
			PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
		},
		Produce:
			'<font color="#28325A">His fine china can efficiently block projectiles.</font><p>Toughness: <font color="#CC241D">high</font></p>Zombies don\'t want to send him to the<br>battlefield, they are afraid of hearing<br>"One shattered, and another one..."',
	},
	{
		PicArr: {
			0: "images/Card/Zombies/CBucketheadZombie.png",
			1: "images/Zombies/wall/BucketheadZombie/0.gif",
			2: "images/Zombies/wall/BucketheadZombie/BucketheadZombie.gif",
			3: "images/Zombies/wall/BucketheadZombie/BucketheadZombieAttack.gif",
			9: "images/Zombies/wall/Zombie/Zombie.gif",
			11: "images/Zombies/wall/BucketheadZombie/1.gif",
		},
	}
);
