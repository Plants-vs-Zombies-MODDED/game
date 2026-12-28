import { OrnIZombies } from "./OrnIZombies.js";
export var oBalloonZombie = InheritO(OrnIZombies, {
	EName: "oBalloonZombie",
	CName: "Balloon Zombie",
	OrnHP: 10,
	StandGif: 2,
	AlmanacGif: 2,
	CardGif: 0,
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
	getShadow(c) {
		return "left:" + (c.beAttackedPointL - 0) + "px;top:" + (c.height - 22) + "px";
	},
	AudioArr: ["ballooninflate", "balloon_pop"],
	BookHandPosition: "85px 40px",
	PicArr: (function () {
		var a = "images/Zombies/BalloonZombie/";
		return [
			"images/Card/Zombies/Balloonzombie.png",
			a + "0.gif",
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
			a + "1.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">Balloon Zombie floats above the fray,<br>immune to most attacks.</font><p>Toughness: <font color="#CC241D">low</font><br>Special: <font color="#CC241D">flying</font><br>Weakness: <font color="#CC241D">cactus and blover</font></p>Balloon Zombie really lucked out. The<br>balloon thing really works and none of<br>the other zombies have picked up on it.',
	GetDX() {
		return -10;
	},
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
					(i, g) => {
						var j = $Z[i];
						var k = oGd.$Balloon;
						var h = j.R;
						j && ((j.FreeSetbodyTime = 0), SetBlock(g));
						k[h] === undefined ? (k[h] = 1) : ++k[h];
						PlaySound2("ballooninflate");
					},
					[c, a]
				)
			: (SetBlock(a), f[b] === undefined ? (f[b] = 1) : ++f[b], PlaySound2("ballooninflate"));
	},
	ChkActs(f, d, g, c) {
		var b;
		var a;
		var e;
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
		--oGd.$Balloon[a.R];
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
					};
					c.DisappearDie = function () {
						ClearChild(this.Ele);
						this.HP = 0;
						delete $Z[this.id];
						this.PZ && oP.MonPrgs();
					};
					c.CrushDie = function () {
						var d = this;
						d.GoingDieHead(d.id, d.PicArr, d);
						ClearChild(d.Ele);
						d.HP = 0;
						delete $Z[d.id];
						d.PZ && oP.MonPrgs();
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
	},
	ExplosionDie() {
		var a = this;
		a.EleBody.src = a.PicArr[a.BoomDieGif];
		oSym.addTask(200, ClearChild, [a.Ele]);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
		--oGd.$Balloon[a.R];
	},
	DisappearDie() {
		ClearChild(this.Ele);
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
		--oGd.$Balloon[this.R];
	},
	CrushDie() {
		this.DisappearDie();
	},
});
