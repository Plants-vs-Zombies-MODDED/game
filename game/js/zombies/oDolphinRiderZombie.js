import { oAquaticZombie } from "./oAquaticZombie.js";
export var oDolphinRiderZombie = InheritO(oAquaticZombie, {
	EName: "oDolphinRiderZombie",
	CName: "Dolphin Rider Zombie",
	HP: 270,
	Lvl: 2,
	BreakPoint: 167,
	width: 282,
	height: 210,
	Lvl: 2,
	getShadow(a) {
		return "left:105px;top:175px";
	},
	GetDX() {
		return -137;
	},
	GetDY() {
		return 0;
	},
	GetDTop: 0,
	Altitude: 1,
	haveDolphin: 1,
	JumpTime: 45,
	beAttackedPointL: 110,
	beAttackedPointR: 190,
	SunNum: 350,
	OSpeed: 3.2,
	Speed: 3.2,
	AlmanacGif: 4,
	BookHandPosition: "36% 82%",
	PicArr: (function () {
		var a = "images/Zombies/DolphinRiderZombie/";
		return [
			"images/Card/Zombies/DolphinRiderZombie.png",
			a + "0.gif",
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "1.gif",
			a + "Attack.gif",
			a + "Head.gif" + $Random,
			a + "Die.gif" + $Random,
			a + "Jump.gif" + $Random,
			a + "Jump2.gif" + $Random,
			a + "Walk3.gif",
			a + "Walk4.gif",
			a + "Die2.gif" + $Random,
			a + "Jump3.gif" + $Random,
		];
	})(),
	AudioArr: ["dolphin_before_jumping", "dolphin_appears", "zombie_entering_water"],
	Produce:
		'<font color="#28325A">Dolphin Rider Zombies use dolphins to<br>exploit weaknesses in your pool defense.</font><p>Toughness: <font color="#CC241D">medium</font><br>Speed: <font color="#CC241D">fast, then slow (after jump)</font><br>Special: <font color="#CC241D">jumps over the first plant he runs<br>into</font><br><font color="#0ca1db">Only appears in the pool</font></p>The dolphin is also a zombie.',
	BirthCallBack(a) {
		PlaySound2("dolphin_appears");
		oAquaticZombie.prototype.BirthCallBack(a);
	},
	Jump(a) {
		a.beAttacked &&
			(PlaySound2("zombie_entering_water"),
			(a.Altitude = 2),
			SetHidden(a.EleShadow),
			(a.EleBody.src = a.PicArr[8]),
			oSym.addTask(
				240,
				(d, b) => {
					var c;
					$Z[d] &&
						b.beAttacked &&
						((b.WalkStatus = 1),
						(b.Altitude = 1),
						(b.OSpeed = b.Speed = 10.8),
						SetStyle(b.Ele, { left: (c = b.X -= 140) + "px" }),
						(b.AttackedLX = c + (b.beAttackedPointL = 185)),
						(b.AttackedRX = c + (b.beAttackedPointR = 265)),
						(b.EleBody.src = b.PicArr[(b.NormalGif = b.WalkGif1)]),
						(b.ChkActs = b.ChkActsL2));
				},
				[a.id, a]
			),
			(a.ChkActs = function () {
				return 1;
			}));
	},
	ChkActsL1(d, c, e, b) {
		if (d.JumpTime <= 0) {
			d.Jump(d);
			return 1;
		}
		var a;
		!(d.FreeFreezeTime || d.FreeSetbodyTime) &&
			((d.AttackedRX -= a = d.Speed), (LX = d.ZX = d.AttackedLX -= a), (d.Ele.style.left = Math.floor((d.X -= a)) + "px"), --d.JumpTime);
		return 1;
	},
	getCrushed(a) {
		this.NormalAttack(this.id, a.id, a.AttackedLX);
		this.getCrushed = function () {
			return false;
		};
		a.Stature > 0 &&
			oSym.addTask(
				50,
				(c) => {
					var b = $Z[c];
					b && b.CrushDie();
				},
				[this.id]
			);
		return false;
	},
	getRaven(a) {
		return (!this.isAttacking && this.NormalAttack(this.id, a, $P[a].AttackedLX), 0);
	},
	JudgeAttack() {
		var f = this;
		var b = f.ZX;
		var d = f.R + "_";
		var c = GetC(b);
		var g = oGd.$;
		var e;
		var a;
		for (e = c - 2; e <= c; e++) {
			if (e > 9) {
				continue;
			}
			for (
				a = 2;
				a > -1;
				(p = g[d + e + "_" + a--]) &&
				(p.EName !== "oBrains"
					? p.AttackedRX >= b &&
						p.AttackedLX < b &&
						((a = -1), (f.JudgeAttack = CZombies.prototype.JudgeAttack), f.NormalAttack(f.id, p.id, p.AttackedLX))
					: p.AttackedRX >= b &&
						p.AttackedLX < b &&
						((a = -1), (f.JudgeAttack = CZombies.prototype.JudgeAttack), (f.NormalAttack = CZombies.prototype.NormalAttack)(f.id, p.id)))
			) {}
		}
	},
	AttackZombie2(c, b, a) {
		c.NormalAttack(b, a, $Z[a].AttackedLX);
	},
	NormalAttack(d, b, g) {
		var f = $Z[d];
		var a = f.Ele;
		var c = f.EleShadow;
		var e = f.EleBody;
		e.src = f.PicArr[9];
		SetHidden(c);
		f.isAttacking = 1;
		f.Altitude = 2;
		f.haveDolphin = 0;
		PlaySound2("dolphin_before_jumping");
		f.getFreeze = function () {
			f.getSnow(f, 20, 0);
		};
		oSym.addTask(
			50,
			(m, j, i, l, q) => {
				var h = $Z[m];
				var k;
				var r;
				var s;
				var n = function () {
					q.src = h.PicArr[10];
					h.isAttacking = 0;
					h.Altitude = 1;
					h.OSpeed = h.Speed = 1.6;
					h.WalkGif0 = 11;
					h.NormalGif = h.WalkGif1 = 10;
					h.LostHeadGif = h.DieGif = 12;
					h.NormalAttack = (s = CZombies.prototype).NormalAttack;
					h.getCrushed = s.getCrushed;
					h.getFreeze = s.getFreeze;
					h.getRaven = s.getRaven;
					h.AttackZombie2 = s.AttackZombie2;
				};
				h &&
					((k = $P[j]) && k.Stature > 0
						? ((h.AttackedRX = (h.X = (h.AttackedLX = h.ZX = r = k.AttackedRX) - (h.beAttackedPointL = 45)) + (h.beAttackedPointR = 100)),
							SetStyle(i, { left: h.X + "px" }),
							(h.EleShadow.style.left = "45px"),
							n())
						: ((h.ZX = h.AttackedLX = (h.X = (h.AttackedRX = g) - (h.beAttackedPointR = 100)) + (h.beAttackedPointL = 45)),
							SetStyle(i, { left: h.X + "px" }),
							(h.EleShadow.style.left = "45px"),
							(q.src = h.PicArr[13]),
							oSym.addTask(
								170,
								(t, w) => {
									var v = $Z[t];
									var u;
									v && n();
								},
								[m, q]
							)));
			},
			[d, b, a, c, e]
		);
	},
	GoingDie() {
		var b = this;
		var c = b.id;
		var a = b.PicArr;
		b.EleBody.src = a[b.haveDolphin ? 7 : 12];
		b.GoingDieHead(c, a, b);
		b.beAttacked = 0;
		b.FreeFreezeTime = b.FreeSetbodyTime = b.FreeSlowTime = 0;
		b.AutoReduceHP(c);
	},
});
