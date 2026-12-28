import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var othugZombie = InheritO(OrnNoneZombies, {
	EName: "othugZombie",
	CName: "Assassin Zombie",
	HP: 550,
	width: 348,
	height: 218,
	AlmanacGif: 13,
	OSpeed: 1.5,
	Speed: 1.5,
	beAttackedPointL: 215,
	beAttackedPointR: 260,
	StandGif: 13,

	GetDX() {
		return -238;
	},
	GetDY() {
		return 2;
	},
	Lvl: 2,
	SunNum: 75,
	BookHandPosition: "-85px -25px",
	PicArr: (function () {
		var a = "images/Zombies/wall/thugZombie/";
		return [
			"images/Card/Zombies/thugZombie.png",
			a + "0.gif",
			a + "PoleVaultingZombie.gif",
			a + "PoleVaultingZombieAttack.gif",
			a + "PoleVaultingZombieLostHead.gif",
			a + "PoleVaultingZombieLostHeadAttack.gif",
			a + "PoleVaultingZombieHead.gif" + $Random,
			a + "PoleVaultingZombieDie.gif" + $Random,
			"images/Zombies/PoleVaultingZombie/BoomDie.gif" + $Random,
			a + "PoleVaultingZombieWalk.gif",
			a + "PoleVaultingZombieLostHeadWalk.gif",
			a + "PoleVaultingZombieJump.gif",
			a + "PoleVaultingZombieJump2.gif",
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Assassin Zombie can squeeze in between<br>your plants unexpectedly.</font><p>Toughness: <font color="#CC241D">high</font></p>Assassins underwent brutal training in<br>their lifetime; after death, although<br>they have forgotten their mission of<br>assassination, they still remember the<br>light-footed techniques they trained<br>repeatedly, and of course, they haven\'t<br>forgotten the delicious brains.',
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
		e.src = "images/Zombies/wall/thugZombie/PoleVaultingZombieJump.gif" + $Random + Math.random();
		SetHidden(c);
		f.isAttacking = 2;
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
							(n.src = "images/Zombies/wall/thugZombie/PoleVaultingZombieWalk.gif"),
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
							(n.src = "images/Zombies/wall/thugZombie/PoleVaultingZombieJump2.gif" + $Random + Math.random()),
							SetVisible(l),
							oSym.addTask(
								80,
								(s, v) => {
									var u = $Z[s];
									var t;
									u &&
										((v.src = "images/Zombies/wall/thugZombie/PoleVaultingZombieWalk.gif"),
										(u.isAttacking = 0),
										(u.Altitude = 1),
										(u.OSpeed = u.Speed = 1.2),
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
