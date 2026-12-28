import { OrnIIZombies } from "./OrnIIZombies.js";
export var oEunZombie = InheritO(OrnIIZombies, {
	EName: "oEunZombie",
	CName: "Talisman Zombie",
	OrnHP: 500,
	HP: 270,
	Lvl: 2,
	LostPaperGif: 13,
	StandGif: 14,
	width: 216,
	height: 164,
	beAttackedPointL: 60,
	beAttackedPointR: 130,
	Speed: 1.5,
	LostPaperSpeed: 1.5,
	BookHandPosition: "50% 80%",
	PicArr: (function () {
		var a = "images/Zombies/wall/EunZombie/";
		return [
			"images/Card/Zombies/EunZombie.png",
			a + "0.gif",
			a + "HeadWalk1.gif",
			a + "HeadAttack1.gif",
			a + "LostHeadWalk1.gif",
			a + "LostHeadAttack1.gif",
			a + "HeadWalk0.gif",
			a + "HeadAttack0.gif",
			a + "LostHeadWalk0.gif",
			a + "LostHeadAttack0.gif",
			a + "Head.gif" + $Random,
			a + "Die.gif" + $Random,
			"images/Zombies/NewspaperZombie/BoomDie.gif" + $Random,
			a + "LostNewspaper.gif",
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Unlike other zombies, this ones a little<br>different.</font><p>Toughness: <font color="#CC241D">high</font><br>Special: <font color="#CC241D">becomes enranged (after losing<br>talisman)</font></p>This spirit-talisman zombie held the<br>rank of First Class during his lifetime.<br>So even though he can no longer walk<br>properly, he constantly reminds himself:<br>wear your robe properly, keep your<br>official cap on...',
	getShadow(a) {
		return "left:75px;top:" + (a.height - 25) + "px";
	},
	GoingDie(b) {
		var a = this;
		var c = a.id;
		a.EleBody.src = b;
		oSym.addTask(200, ClearChild, [
			NewImg(0, a.PicArr[a.HeadGif], "left:" + a.AttackedLX + "px;top:" + (a.pixelTop - 20) + "px;z-index:" + a.zIndex, EDPZ),
		]);
		a.beAttacked = 0;
		a.FreeFreezeTime = a.FreeSetbodyTime = a.FreeSlowTime = 0;
		a.AutoReduceHP(c);
	},
	getHurtOrnLost(j, a, g, m, c, l, k, i) {
		var e = this;
		if (!e.beAttacked) {
			k && e.DisappearDie();
			return;
		}
		var b = e.id;
		var h = e.HP;
		var d = e.PicArr;
		var f = e.isAttacking;
		switch (true) {
			case (h -= g) < 1:
				e.HP = 0;
				e.NormalDie();
				return;
			case h < 91:
				e.HP = h;
				e.GoingDie(d[[e.OrnLostHeadNormalGif, e.OrnLostHeadAttackGif][f]]);
				return;
		}
		e.HP = h;
		switch (m) {
			case -1:
				e.getSlow(e, b, 1e3);
				break;
			case 1:
				e.getFireball(e, b, a);
				break;
			default:
				!i && j === -1 && e.PlayNormalballAudio();
		}
		SetAlpha(e.EleBody, 50, 0.5);
		oSym.addTask(
			10,
			(q) => {
				var n = $Z[q];
				n && SetAlpha(n.EleBody, 100, 1);
			},
			[b]
		);
	},
	getSnowPea(c, a, b) {
		PlaySound2("splat" + Math.floor(1 + Math.random() * 3));
		c.getHit0(c, a, b);
	},
	getFirePea(f, b, e) {
		f.PlayFireballAudio();
		(f.FreeSlowTime || f.FreeFreezeTime) && ((f.Speed = f.OSpeed), (f.FreeSlowTime = 0), (f.FreeFreezeTime = 0));
		f.Attack = 110;
		var d = f.AttackedLX;
		var g = f.AttackedRX;
		var a = oZ.getArZ(d, d + 40, f.R);
		var c = a.length;
		var h;
		while (c--) {
			(h = a[c]) !== this && h.getFirePeaSputtering();
		}
		(f.HP -= b) < f.BreakPoint
			? ((f.getFirePea = OrnNoneZombies.prototype.getFirePea),
				f.GoingDie(f.PicArr[[f.LostHeadGif, f.LostHeadAttackGif][f.isAttacking]]),
				(f.getHit = f.getHit0 = f.getHit1 = f.getHit2 = f.getHit3 = function () {}))
			: (f.CheckOrnHP(f, f.id, f.OrnHP, b, f.PicArr, f.isAttacking, 0),
				f.SetAlpha(f, f.EleBody, 50, 0.5),
				oSym.addTask(
					10,
					(j, i) => {
						(i = $Z[j]) && i.SetAlpha(i, i.EleBody, 100, 1);
					},
					[f.id]
				));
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
				(c.getFirePea = OrnNoneZombies.prototype.getFirePea),
				(c.getSnowPea = OrnNoneZombies.prototype.getSnowPea),
				(c.getHit = c.getHit0 = c.getHit1 = c.getHit2 = c.getHit3 = function () {}));
	},
	getHit1(b, a) {
		(b.HP -= a) < b.BreakPoint
			? (b.GoingDie(b.PicArr[[b.LostHeadGif, b.LostHeadAttackGif][b.isAttacking]]),
				(b.getFirePea = OrnNoneZombies.prototype.getFirePea),
				(b.getSnowPea = OrnNoneZombies.prototype.getSnowPea),
				(b.getHit = b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function () {}))
			: (b.CheckOrnHP(b, b.id, b.OrnHP, a, b.PicArr, b.isAttacking, 0),
				b.SetAlpha(b, b.EleBody, 50, 0.5),
				oSym.addTask(
					10,
					(d, c) => {
						(c = $Z[d]) && c.SetAlpha(c, c.EleBody, 100, 1);
					},
					[b.id]
				));
	},
	getHit2(b, a) {
		(b.HP -= a) < b.BreakPoint
			? (b.GoingDie(b.PicArr[[b.LostHeadGif, b.LostHeadAttackGif][b.isAttacking]]),
				(b.getFirePea = OrnNoneZombies.prototype.getFirePea),
				(b.getSnowPea = OrnNoneZombies.prototype.getSnowPea),
				(b.getHit = b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function () {}))
			: (b.SetAlpha(b, b.EleBody, 50, 0.5),
				oSym.addTask(
					10,
					(d, c) => {
						(c = $Z[d]) && c.SetAlpha(c, c.EleBody, 100, 1);
					},
					[b.id]
				));
	},
	getHit3(b, a) {
		(b.HP -= a) < b.BreakPoint
			? (b.GoingDie(b.PicArr[[b.LostHeadGif, b.LostHeadAttackGif][b.isAttacking]]),
				(b.getFirePea = OrnNoneZombies.prototype.getFirePea),
				(b.getSnowPea = OrnNoneZombies.prototype.getSnowPea),
				(b.getHit = b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function () {}))
			: (b.CheckOrnHP(b, b.id, b.OrnHP, a, b.PicArr, b.isAttacking, 0),
				b.SetAlpha(b, b.EleBody, 50, 0.5),
				oSym.addTask(
					10,
					(d, c) => {
						(c = $Z[d]) && c.SetAlpha(c, c.EleBody, 100, 1);
					},
					[b.id]
				));
	},
	CheckOrnHP(g, h, d, c, f, b, a) {
		var e = OrnNoneZombies.prototype;
		(g.OrnHP = d -= c) < 1 &&
			(a && (g.HP += d),
			(g.ChkActs = function () {
				return 1;
			}),
			(g.ChkActs1 = function () {
				return 1;
			}),
			(g.EleBody.src = f[g.LostPaperGif] + $Random + Math.random()),
			(g.Ornaments = 0),
			(g.LostHeadGif = 8),
			(g.LostHeadAttackGif = 9),
			(g.getFirePea = e.getFirePea),
			(g.getSnowPea = e.getSnowPea),
			(g.getHit = g.getHit0 = g.getHit1 = g.getHit2 = g.getHit3 = e.getHit),
			oSym.addTask(
				150,
				(m, l) => {
					var k = $Z[m];
					if (!k) {
						return;
					}
					var j = CZombies.prototype;
					var i = (k.OSpeed = k.LostPaperSpeed);
					k.ChkActs = j.ChkActs;
					k.ChkActs1 = j.ChkActs1;
					k.Speed && (k.Speed = !k.FreeSlowTime ? i : 0.5 * i);
					if (!k.beAttacked) {
						return;
					}
					PlaySound2("newspaper_rarrgh2");
					k.EleBody.src = l;
					k.JudgeAttack();
				},
				[h, f[[(g.NormalGif = g.OrnLostNormalGif), (g.AttackGif = g.OrnLostAttackGif)][b]]]
			));
	},
});
