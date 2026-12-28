import { oBalloonZombie } from "./oBalloonZombie.js";
export var oJY = InheritO(oBalloonZombie, {
	EName: "oJY",
	CName: "Fish Thrower Imp",
	OrnHP: 1,
	HP: 1,
	BookHandPosition: "125% 58px",
	PicArr: (function () {
		var a = "images/Zombies/JY/";
		return [
			"images/Card/Zombies/JY.png",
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
			a + "BalloonZombie.gif",
		];
	})(),
	Produce:
		'<font color="#28325A">The Fish Thrower Imp uses a fish-shaped<br>flying device to evade ground attacks.</font><p>Speed: <font color="#CC241D">fast</font><br>Special: <font color="#CC241D">flying</font><br>Weakness: <font color="#CC241D">cactus</font></p>Having once stood on the shoulders of<br>giants, he also wanted to experience the<br>feeling of being a giant. He tied the<br>fish-shaped flying device to his back, but<br>to his surprise, this.. thing actually made<br>him fly.',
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
		a.EleBody.src = "images/Zombies/JY/Drop.gif" + $Random + Math.random();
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
					c.EleBody.src = "images/Zombies/JY/Walk.gif";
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
