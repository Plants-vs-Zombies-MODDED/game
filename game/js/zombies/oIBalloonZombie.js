import { OrnIZombies } from "./OrnIZombies.js";
import { oZomboni } from "./oZomboni.js";
export var oIBalloonZombie = InheritO(OrnIZombies, {
	EName: "oIBalloonZombie",
	CName: "Balloon Zombie",
	OrnHP: 20,
	StandGif: 2,
	SunNum: 100,
	width: 207,
	height: 197,
	beAttackedPointL: 30,
	beAttackedPointR: 85,
	OSpeed: 3.2,
	Speed: 3.2,
	Altitude: 3,
	OrnLostNormalGif: 9,
	OrnLostAttackGif: 3,
	BreakBall: false, // 气球是否被戳破
	MulBallNum() {
		// 减去气球数
		if (!this.BreakBall) {
			((this.BreakBall = true), (oGd.$Balloon[this.R] |= 0), --oGd.$Balloon[this.R]);
		}
	},
	getShadow(a) {
		return "left:" + (a.beAttackedPointL - 10) + "px;top:" + (a.height - 32) + "px";
	},
	CanPass(d, c) {
		return c;
	},
	AudioArr: ["ballooninflate", "balloon_pop"],
	BookHandPosition: "80% 80%",
	PicArr: (function () {
		var a = "images/Zombies/BalloonZombie/";
		return [
			"images/Card/Zombies/IBalloonzombie.png",
			a + "1.gif",
			a + "1.gif",
			a + "Attack.gif",
			a + "Walk2.gif",
			a + "Attack2.gif",
			a + "Head.gif" + $Random,
			a + "Die.gif" + $Random,
			a + "Boom.gif",
			a + "Walk.gif",
			a + "Drop.gif",
			a + "Boom2.gif",
		];
	})(),
	Produce:
		'气球僵尸漂浮在空中，躲过大多数攻击。<p>韧性：<font color="#CC241D">低</font><br>特点：<font color="#CC241D">飞行</font><br>弱点：<font color="#CC241D">仙人掌和三叶草</font></p>气球僵尸真幸运。气球有很多功效，而其他僵尸都不曾捡到过。',
	BirthCallBack(e) {
		var d = e.delayT;
		var c = e.id;
		var a = (e.Ele = $(c));
		var f = oGd.$Balloon;
		var b = e.R;
		e.EleShadow = a.firstChild;
		e.EleBody = a.childNodes[1];
		d
			? oSym.addTask(
					d,
					(i, g, c) => {
						var j = $Z[i];
						var k = oGd.$Balloon;
						j && ((j.FreeSetbodyTime = 0), SetBlock(g));
						((k[c] |= 0), ++k[c]); // 增加数量
						PlaySound2("ballooninflate");
					},
					[c, a, b]
				)
			: (SetBlock(a), f[b] === undefined ? (f[b] = 1) : ++f[b], PlaySound2("ballooninflate"));
	},
	ChkActs(f, d, g, c) {
		var b;
		var a;
		var e;
		if (f.Altitude === 3 && f.AttackedRX < GetX(1)) {
			// 气球掉落
			f.Drop();
			return 1;
		}
		!(f.FreeFreezeTime || f.FreeSetbodyTime)
			? (a = f.AttackedRX -= b = f.Speed) < -50
				? (g.splice(c, 1), f.DisappearDie(), (e = 0))
				: (a < 100 &&
						!f.PointZombie &&
						((f.PointZombie = 1),
						!oS.CardKind && (StopMusic(), PlaySound2("losemusic", false)),
						f.ChangeR({
							R: d,
							ar: [oS.R - 1],
							CustomTop: 400 - f.height + f.GetDY(),
						})),
					(f.ZX = f.AttackedLX -= b),
					(f.Ele.style.left = Math.floor((f.X -= b)) + "px"),
					(e = 1))
			: (e = 1);
		return e;
	},
	Drop() {
		var a = this;
		PlaySound2("balloon_pop");
		a.EleBody.src = "images/Zombies/BalloonZombie/Drop.gif" + $Random + Math.random();
		a.ChkActs = function () {
			return 1;
		};
		a.Altitude = 4;
		a.MulBallNum();
		oSym.addTask(
			120,
			(b) => {
				var c = $Z[b];
				if (c) {
					c.BoomDieGif = 11;
					c.Altitude = 1;
					c.OSpeed = c.Speed = 1.6;
					c.getFreeze = OrnIZombies.prototype.getFreeze;
					c.EleBody.src = "images/Zombies/BalloonZombie/Walk.gif";
					c.ChkActs = OrnIZombies.prototype.ChkActs;
					c.ExplosionDie = function () {
						var d = this;
						d.EleBody.src = d.PicArr[d.BoomDieGif];
						oSym.addTask(200, ClearChild, [d.Ele]);
						d.HP = 0;
						delete $Z[d.id];
						d.PZ && oP.MonPrgs();
						d.MulBallNum();
					};
					c.DisappearDie = function () {
						ClearChild(this.Ele);
						this.HP = 0;
						delete $Z[this.id];
						this.PZ && oP.MonPrgs();
						this.MulBallNum();
					};
					c.CrushDie = function () {
						var d = this;
						d.GoingDieHead(d.id, d.PicArr, d);
						ClearChild(d.Ele);
						d.HP = 0;
						delete $Z[d.id];
						d.PZ && oP.MonPrgs();
						d.MulBallNum();
					};
				}
			},
			[a.id]
		);
	},
	getFreeze(b, a) {
		b.Attack = 50;
		b.Speed = 0.5 * b.OSpeed;
		oSym.addTask(
			1500,
			(d, c) => {
				var e = $Z[d];
				e && e.FreeSlowTime === c && ((e.FreeSlowTime = 0), (e.Attack = 100), (e.Speed = e.OSpeed));
			},
			[a, (b.FreeSlowTime = oSym.Now + 1500)]
		);
	},
	NormalDie() {
		var a = this;
		a.EleBody.src = a.PicArr[a.DieGif];
		oSym.addTask(250, ClearChild, [a.Ele]);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
		a.MulBallNum();
	},
	ExplosionDie() {
		var a = this;
		a.EleBody.src = a.PicArr[a.BoomDieGif];
		oSym.addTask(200, ClearChild, [a.Ele]);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
		a.MulBallNum();
	},
	DisappearDie() {
		ClearChild(this.Ele);
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
		this.MulBallNum();
	},
	CrushDie() {
		this.DisappearDie();
	},
	getDispelled() {
		if (this.Altitude !== 3 || this.AttackedRX < GetX(0)) {
			return;
		}
		this.ChkActs = function () {
			return 1;
		};
		(function callee(id) {
			var o = $Z[id];
			if (!o) {
				return;
			}
			var d = (o.WalkDirection = 1);
			var { R } = o;
			var C = GetC(o.AttackedLX);
			var sx = 50;
			o.AttackedLX += sx;
			o.ZX += sx;
			o.X += sx;
			if (o.AttackedLX > oS.W) {
				o.DisappearDie();
				return;
			}
			SetStyle($(id), { left: o.X + "px" });
			oSym.addTask(2, callee, [id]);
		})(this.id);
	},
	getFirePeaSputtering() {
		this.Altitude === 1 && this.getHit0(this, 13);
	},
	prepareBirth: oZomboni.prototype.prepareBirth,
});
