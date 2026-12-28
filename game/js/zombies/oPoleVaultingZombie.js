import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oPoleVaultingZombie = InheritO(OrnNoneZombies, {
	EName: "oPoleVaultingZombie",
	CName: "Pole Vaulting Zombie",
	HP: 270,
	width: 348,
	height: 218,
	OSpeed: 3.2,
	Speed: 3.2,
	beAttackedPointL: 215,
	beAttackedPointR: 260,
	StandGif: 13,
	AlmanacGif: 13,
	GetDX() {
		return -238;
	},
	GetDY() {
		return 2;
	},
	Lvl: 2,
	SunNum: 75,
	BookHandPosition: "120% 135%",
	PicArr: (function () {
		var a = "images/Zombies/PoleVaultingZombie/";
		return [
			"images/Card/Zombies/PoleVaultingZombie.png",
			a + "0.gif",
			a + "PoleVaultingZombie.gif",
			a + "PoleVaultingZombieAttack.gif",
			a + "PoleVaultingZombieLostHead.gif",
			a + "PoleVaultingZombieLostHeadAttack.gif",
			a + "PoleVaultingZombieHead.gif" + $Random,
			a + "PoleVaultingZombieDie.gif" + $Random,
			a + "BoomDie.gif" + $Random,
			a + "PoleVaultingZombieWalk.gif",
			a + "PoleVaultingZombieLostHeadWalk.gif",
			a + "PoleVaultingZombieJump.gif",
			a + "PoleVaultingZombieJump2.gif",
			a + "1.gif",
		];
	})(),
	AudioArr: ["polevault", "grassstep"],
	Produce:
		'<font color="#28325A">Pole Vaulting Zombie vaults with a pole.</font><p>Toughness: <font color="#CC241D">medium</font><br>Speed: <font color="#CC241D">fast, then normal (after jump)</font><br>Special: <font color="#CC241D">jumps the first plant he runs into</font></p>Some zombies take it further, aspire<br>more, push themselves beyond the normal<br>into greatness. That\'s Pole Vaulting<br>Zombie right there. That is so him.',
	getShadow(a) {
		return "left:" + (a.beAttackedPointL - 20) + "px;top:" + (a.height - 35) + "px";
	},
	GoingDieHead(c, a, b) {
		oSym.addTask(200, ClearChild, [NewImg(0, a[b.HeadGif], "left:" + b.X + "px;top:" + (b.pixelTop - 20) + "px;z-index:" + b.zIndex, EDPZ)]);
	},
	JudgeAttack() {
		var g = this;
		var b = g.ZX;
		var d = g.R + "_";
		var c = GetC(b);
		var h = oGd.$;
		var f;
		var a;
		var e = b - 74;
		for (f = c - 2; f <= c; f++) {
			if (f > 9) {
				continue;
			}
			for (
				a = 2;
				a > -1;
				(p = h[d + f + "_" + a--]) &&
				(p.EName !== "oBrains"
					? p.AttackedRX >= e &&
						p.AttackedLX < b &&
						p.canEat &&
						((a = -1), (g.JudgeAttack = CZombies.prototype.JudgeAttack), g.NormalAttack(g.id, p.id, p.AttackedLX))
					: p.AttackedRX >= b &&
						p.AttackedLX < b &&
						((a = -1), (g.JudgeAttack = CZombies.prototype.JudgeAttack), (g.NormalAttack = CZombies.prototype.NormalAttack)(g.id, p.id)))
			) {}
		}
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
	NormalAttack(d, b, g) {
		var f = $Z[d];
		var a = f.Ele;
		var c = f.EleShadow;
		var e = f.EleBody;
		e.src = "images/Zombies/PoleVaultingZombie/PoleVaultingZombieJump.gif" + $Random + Math.random();
		PlaySound2("grassstep");
		SetHidden(c);
		f.isAttacking = 1;
		f.Altitude = 2;
		f.getFreeze = function () {
			f.getSnowPea(f, 20);
		};
		oSym.addTask(
			50,
			(h) => {
				$Z[h] && PlaySound2("polevault");
			},
			[d]
		);
		oSym.addTask(
			100,
			(m, j, i, l, n) => {
				var h = $Z[m];
				var k;
				var q;
				var r;
				h &&
					((k = $P[j]) && k.Stature > 0
						? ((h.AttackedRX = (h.X = (h.AttackedLX = h.ZX = q = k.AttackedRX) - h.beAttackedPointL) + h.beAttackedPointR),
							SetStyle(i, { left: h.X + "px" }),
							(n.src = "images/Zombies/PoleVaultingZombie/PoleVaultingZombieWalk.gif"),
							SetVisible(l),
							(h.isAttacking = 0),
							(h.Altitude = 1),
							(h.OSpeed = h.Speed = 1.6),
							(h.NormalGif = 9),
							(h.LostHeadGif = 10),
							(h.NormalAttack = (r = CZombies.prototype).NormalAttack),
							(h.getCrushed = r.getCrushed),
							(h.getFreeze = r.getFreeze),
							(h.getRaven = r.getRaven))
						: ((h.ZX = h.AttackedLX = (h.X = (h.AttackedRX = g) - h.beAttackedPointR) + h.beAttackedPointL),
							SetStyle(i, { left: h.X + "px" }),
							(n.src = "images/Zombies/PoleVaultingZombie/PoleVaultingZombieJump2.gif" + $Random + Math.random()),
							SetVisible(l),
							oSym.addTask(
								80,
								(s, v) => {
									var u = $Z[s];
									var t;
									u &&
										((v.src = "images/Zombies/PoleVaultingZombie/PoleVaultingZombieWalk.gif"),
										(u.isAttacking = 0),
										(u.Altitude = 1),
										(u.OSpeed = u.Speed = 1.6),
										(u.NormalGif = 9),
										(u.LostHeadGif = 10),
										(u.NormalAttack = (t = CZombies.prototype).NormalAttack),
										(u.getCrushed = t.getCrushed),
										(u.getFreeze = t.getFreeze),
										(u.getRaven = t.getRaven));
								},
								[m, n]
							)));
			},
			[d, b, a, c, e]
		);
	},
});
