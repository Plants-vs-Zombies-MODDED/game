import { oConeheadZombie } from "./oConeheadZombie.js";
export var oIBucketheadZombie = InheritO(
	oConeheadZombie,
	{
		EName: "oIBucketheadZombie",
		CName: "Buckethead Zombie",
		OrnHP: 1100,
		Lvl: 3,
		SunNum: 125,
		PlayNormalballAudio() {
			PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
		},
		Produce:
			'他的铁桶头盔，能极大程度的承受伤害。<p>韧性：<font color="#CC241D">高</font><br>弱点：<font color="#CC241D">土豆雷</font></p>铁桶头僵尸经常戴着水桶，在冷漠的世界里显得独一无二。但事实上，他只是忘记了，那铁桶还在他头上而已。',
	},
	{
		PicArr: {
			0: "images/Card/Zombies/IBucketheadZombie.png",
			1: "images/Zombies/BucketheadZombie/0.gif",
			2: "images/Zombies/BucketheadZombie/BucketheadZombie.gif",
			3: "images/Zombies/BucketheadZombie/BucketheadZombieAttack.gif",
			9: "images/Zombies/Zombie/Zombie.gif",
			11: "images/Zombies/BucketheadZombie/1.gif",
		},
	}
);
