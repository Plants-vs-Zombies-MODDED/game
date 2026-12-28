import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oJackinTheBoxZombie = InheritO(OrnNoneZombies, {
	EName: "oJackinTheBoxZombie",
	CName: "Jack-in-the-Box Zombie",
	SunNum: 100,
	HP: 270,
	Lvl: 3,
	Status: 1,
	BookHandPosition: "30% 70%",
	width: 196,
	height: 181,
	beAttackedPointL: 120,
	beAttackedPointR: 170,
	StandGif: 5,
	NormalGif: 6,
	AlmanacGif: 5,
	DieGif: 3,
	BoomDieGif: 4,
	HeadGif: 11,
	LostHeadGif: 9,
	LostHeadAttackGif: 10,
	AttackGif: 2,
	OSpeed: 3.6,
	Speed: 3.6,
	Produce:
		'<font color="#28325A">This zombie carries an explosive surprise.</font><p>Toughness: <font color="#CC241D">medium</font><br>Speed: <font color="#CC241D">fast</font><br>Special: <font color="#CC241D">jack-in-the-box explodes</font><br>Weakness: <font color="#CC241D">magnet-shroom</font></p>This zombie shivers, not because he\'s cold<br>but because he\'s crazy.',
	BookHandPosition: "6px 80%",
	AudioArr: ["jackinthebox", "explosion"],
	PicArr: (function () {
		var a = "images/Zombies/JackinTheBoxZombie/";
		return [
			"images/Card/Zombies/JackboxZombie.png",
			a + "0.gif",
			a + "Attack.gif",
			a + "Die.gif" + $Random,
			a + "BoomDie.gif" + $Random,
			a + "1.gif",
			a + "Walk.gif",
			a + "OpenBox.gif",
			a + "Boom.gif" + $Random,
			a + "LostHead.gif",
			a + "LostHeadAttack.gif",
			"images/Zombies/Zombie/ZombieHead.gif" + $Random,
		];
	})(),
	RandomOpenBox(a) {
		oSym.addTask(
			Math.floor(Math.random() * 100) > 4 ? Math.floor(1325 + Math.random() * 976) : Math.floor(450 + Math.random() * 301),
			(c) => {
				var b = $Z[c];
				b && b.beAttacked && b.OpenBox(c);
			},
			[a]
		);
	},
	OpenBox(b) {
		var a = $Z[b];
		a.EleBody.src = a.PicArr[7];
		a.ChkActs = a.ChkActs1 = function () {
			return 1;
		};
		a.JudgeAttack = function () {
			var g = this;
			var d = g.ZX;
			var e = g.R + "_";
			var f = GetC(d);
			var h = oGd.$;
			var c;
			(c = g.JudgeLR(g, e, f, d, h) || g.JudgeSR(g, e, f, d, h))
				? (!g.isAttacking && ((g.isAttacking = 1), (g.EleBody.src = g.PicArr[g.AttackGif])), g.NormalAttack(c[0], c[1]))
				: g.isAttacking && (g.isAttacking = 0);
		};
		a.JudgeAttackH = function () {
			var e = this;
			var d = oZ.getZ0(e.ZX, e.R);
			var f = e.id;
			var c;
			d && d.beAttacked && d.AttackedLX < oS.W && d.Altitude === 1
				? !e.isAttacking
					? ((e.isAttacking = 1), (e.EleBody.src = e.PicArr[e.AttackGif]), e.AttackZombie(f, (c = d.id)), !d.isAttacking && d.AttackZombie2(d, c, f))
					: e.AttackZombie(f, d.id, 1)
				: e.isAttacking && (e.isAttacking = 0);
		};
		a.getPea =
			a.getSnowPea =
			a.getFirePeaSputtering =
			a.getFirePea =
			a.getHit =
			a.getHit0 =
			a.getHit1 =
			a.getHit2 =
			a.getHit3 =
			a.ChangeR =
			a.bedevil =
				function () {};
		oSym.addTask(
			50,
			(c) => {
				$Z[c] &&
					((a.Status = 0),
					!--oGd.$JackinTheBox && StopSound2("jackinthebox"),
					PlaySound2("jackinthebox"),
					oSym.addTask(
						90,
						(f) => {
							var e = $Z[f];
							var d;
							e &&
								((d = NewImg("", "", "width:306px;height:300px;left:" + (e.X - 16) + "px;top:" + (e.pixelTop - 90) + "px;z-index:20")),
								PlaySound2("explosion"),
								(d.src = e.PicArr[8]),
								EDPZ.appendChild(d),
								oSym.addTask(70, ClearChild, [d]),
								e.PZ
									? (function (k, g) {
											var q = Math.max(1, k - 1);
											var o = Math.min(oS.R, k + 1);
											var n = Math.max(1, g - 1);
											var h = Math.min(oS.C, g + 1);
											var r = oGd.$;
											var l;
											var j = "";
											var m;
											do {
												g = n;
												do {
													j = q + "_" + g + "_";
													for (l = 0; l < 4; l++) {
														(m = r[j + l]) && m.BoomDie();
													}
												} while (g++ < h);
											} while (q++ < o);
										})(e.R, GetC(e.ZX))
									: (function (j, l) {
											var m = j - 120;
											var o = j + 120;
											var h = Math.min(1, l - 1);
											var g = Math.max(oS.R, l + 1);
											var n;
											var k;
											do {
												k = (n = oZ.getArZ(m, o, h)).length;
												while (k--) {
													n[k].ExplosionDie();
												}
											} while (h++ < g);
										})(e.ZX, e.R),
								e.DisappearDie());
						},
						[c]
					));
			},
			[b]
		);
	},
	getShadow(a) {
		return "left:" + (a.beAttackedPointL - 8) + "px;top:" + (a.height - 32) + "px";
	},
	BirthCallBack(d) {
		var c = d.delayT;
		var b = d.id;
		var a = (d.Ele = $(b));
		d.EleShadow = a.firstChild;
		d.EleBody = a.childNodes[1];
		c
			? oSym.addTask(
					c,
					(f, e) => {
						var g = $Z[f];
						g && (PlaySound2("jackinthebox", true), ++oGd.$JackinTheBox, (g.FreeSetbodyTime = 0), SetBlock(e), g.RandomOpenBox(f));
					},
					[b, a]
				)
			: (PlaySound2("jackinthebox", true), ++oGd.$JackinTheBox, SetBlock(a), d.RandomOpenBox(b));
	},
	NormalDie() {
		var a = this;
		a.Status && !--oGd.$JackinTheBox && StopSound2("jackinthebox");
		a.EleBody.src = a.PicArr[a.DieGif];
		oSym.addTask(250, ClearChild, [a.Ele]);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
	},
	ExplosionDie() {
		var a = this;
		a.Status && !--oGd.$JackinTheBox && StopSound2("jackinthebox");
		a.EleBody.src = a.PicArr[a.BoomDieGif];
		oSym.addTask(300, ClearChild, [a.Ele]);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
	},
	DisappearDie() {
		this.Status && !--oGd.$JackinTheBox && StopSound2("jackinthebox");
		ClearChild(this.Ele);
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
	},
	CrushDie() {
		var a = this;
		a.Status && !--oGd.$JackinTheBox && StopSound2("jackinthebox");
		a.GoingDieHead(a.id, a.PicArr, a);
		ClearChild(a.Ele);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
	},
});
