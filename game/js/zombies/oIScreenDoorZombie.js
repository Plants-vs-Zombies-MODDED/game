import { oNewspaperZombie } from "./oNewspaperZombie.js";
import { CZombies } from "./CZombies.js";
export var oIScreenDoorZombie = InheritO(oNewspaperZombie, {
	EName: "oIScreenDoorZombie",
	CName: "Screen Door Zombie",
	OrnHP: 1100,
	Lvl: 3,
	SunNum: 100,
	StandGif: 13,
	width: 166,
	height: 144,
	beAttackedPointL: 60,
	beAttackedPointR: 116,
	PicArr: (function () {
		var a = "images/Zombies/ScreenDoorZombie/";
		var b = "images/Zombies/Zombie/";
		return [
			"images/Card/Zombies/IScreenDoorZombie.png",
			a + "0.gif",
			a + "HeadWalk1.gif",
			a + "HeadAttack1.gif",
			a + "LostHeadWalk1.gif",
			a + "LostHeadAttack1.gif",
			b + "Zombie.gif",
			b + "ZombieAttack.gif",
			b + "ZombieLostHead.gif",
			b + "ZombieLostHeadAttack.gif",
			b + "ZombieHead.gif" + $Random,
			b + "ZombieDie.gif" + $Random,
			"images/Zombies/BoomDie.gif" + $Random,
			a + "1.gif",
		];
	})(),
	PlayNormalballAudio() {
		PlaySound2("splat" + Math.floor(1 + Math.random() * 3));
	},
	Produce:
		'他的铁栅门是有效的盾牌。<p>韧性：<font color="#CC241D">低</font><br>铁栅门韧性：<font color="#CC241D">高</font><br>弱点：大喷菇和磁力菇</p>门板僵尸上次拜访过的房主防守并不专业，在吃掉房主的脑子后拿走了他家的铁栅门。',
	GoingDie: CZombies.prototype.GoingDie,
	getFirePea(c, a, b) {
		PlaySound2(b === c.WalkDirection ? ["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)] : "splat" + Math.floor(1 + Math.random() * 3));
		c.getHit0(c, a, b);
	},
	getFirePeaSputtering() {},
	getSnowPea(c, a, b) {
		PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
		c.getHit0(c, a, b);
	},
	getPea(c, a, b) {
		PlaySound2(b === c.WalkDirection ? ["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)] : "splat" + Math.floor(1 + Math.random() * 3));
		c.getHit0(c, a, b);
	},
	getHit0(c, a, b) {
		b === c.WalkDirection
			? (c.CheckOrnHP(c, c.id, c.OrnHP, a, c.PicArr, c.isAttacking, 1),
				c.SetAlpha(c, c.EleBody, 50, 0.5),
				oSym.addTask(
					10,
					(e, d) => {
						(d = $Z[e]) && d.SetAlpha(d, d.EleBody, 100, 1);
					},
					[c.id]
				))
			: (c.HP -= a) < c.BreakPoint &&
				(c.GoingDie(c.PicArr[[c.LostHeadGif, c.LostHeadAttackGif][c.isAttacking]]),
				(c.getHit = c.getHit0 = c.getHit1 = c.getHit2 = c.getHit3 = function () {}));
	},
	CheckOrnHP(g, h, d, c, f, b, a) {
		var e = OrnNoneZombies.prototype;
		(g.OrnHP = d -= c) < 1 &&
			(a && (g.HP += d),
			(g.Ornaments = 0),
			(g.EleBody.src = f[[(g.NormalGif = g.OrnLostNormalGif), (g.AttackGif = g.OrnLostAttackGif)][b]]),
			(g.LostHeadGif = 8),
			(g.LostHeadAttackGif = 9),
			(g.getPea = e.getPea),
			(g.getFirePea = e.getFirePea),
			(g.getFirePeaSputtering = e.getFirePeaSputtering),
			(g.getSnowPea = g.getSnowPea),
			(g.PlayNormalballAudio = e.PlayNormalballAudio),
			(g.PlayFireballAudio = e.PlayFireballAudio),
			(g.PlaySlowballAudio = e.PlaySlowballAudio),
			(g.getHit = g.getHit0 = g.getHit1 = g.getHit2 = g.getHit3 = e.getHit));
	},
	getFireball(c, a, b) {
		b !== c.WalkDirection
			? ((c.FreeSlowTime = 0), (c.Attack = 100), c.Speed !== c.OSpeed ? (c.PlayNormalballAudio(), (c.Speed = c.OSpeed)) : c.PlayFireballAudio())
			: c.PlayNormalballAudio();
	},
	getSputtering() {},
	getSlow(d, a, c, b, e) {
		b !== d.WalkDirection || e !== -1 ? CZombies.prototype.getSlow(d, a, c) : d.PlayNormalballAudio();
	},
});
