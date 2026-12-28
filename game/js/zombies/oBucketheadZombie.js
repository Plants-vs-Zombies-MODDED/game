import { oConeheadZombie } from "./oConeheadZombie.js";
export var oBucketheadZombie = InheritO(
	oConeheadZombie,
	{
		EName: "oBucketheadZombie",
		CName: "Buckethead Zombie",
		OrnHP: 1100,
		Lvl: 3,
		SunNum: 125,
		HeadPosition: [
			{
				x: 82,
				y: 30,
				width: 40,
				height: 40,
			},
			{
				x: 82,
				y: 30,
				width: 40,
				height: 40,
			},
		],
		PlayNormalballAudio() {
			PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
		},
		Produce:
			'<font color="#28325A">His bucket hat makes him extremely<br>resistant to damage.</font><p>Toughness: <font color="#CC241D">high</font><br>Weakness: <font color="#CC241D">magnet-shroom</font></p>Buckethead Zombie always wore a bucket.<br>Part of it was to assert his uniqueness<br>in an uncaring world. Mostly he just<br>forgot it was there in the first place.',
	},
	{
		PicArr: {
			0: "images/Card/Zombies/BucketheadZombie.png",
			1: "images/Zombies/BucketheadZombie/0.gif",
			2: "images/Zombies/BucketheadZombie/BucketheadZombie.gif",
			3: "images/Zombies/BucketheadZombie/BucketheadZombieAttack.gif",
			9: "images/Zombies/Zombie/Zombie.gif",
			11: "images/Zombies/BucketheadZombie/1.gif",
		},
	}
);
