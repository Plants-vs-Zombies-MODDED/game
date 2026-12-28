import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oDancingZombie = InheritO(OrnNoneZombies, {
	EName: "oDancingZombie",
	CName: "Dancing Zombie ",
	HP: 500,
	BreakPoint: 166,
	Lvl: 3,
	StandGif: 9,
	SunNum: 350,
	beAttackedPointL: 40,
	beAttackedPointR: 85,
	width: 184,
	height: 176,
	AudioArr: ["dancer"],
	OSpeed: 7.2,
	Speed: 7.2,
	NormalGif: 9,
	GetDTop: 5,
	getShadow(a) {
		return "left:30px;top:146px";
	},
	GetDX() {
		return -50;
	},
	GetDY() {
		return -5;
	},
	LostHeadGif: 14,
	addSpotlight: (function () {
		var a;
		var b;
		$User.Browser.IE6 ? ((a = "_8"), (b = "filter:alpha(opacity=30)")) : (a = b = "");
		return function (d, f, c) {
			var g = $Z[d];
			var e;
			NewEle(d + "_spotlightCon", "div", "position:absolute;left:-30px;top:-400px;width:184px;height:600px;overflow:hidden", 0, c).appendChild(
				(g.spotlight = NewImg(d + "_spotlight", "images/Zombies/DancingZombie/spotlight" + a + ".png", "left:0;top:0;width:920px;height:600px;" + b))
			);
			e = NewEle(d + "_spotlight2Con", "div", "position:absolute;left:-25px;top:135px;width:184px;height:60px;overflow:hidden", 0);
			c.insertBefore(e, f.EleShadow);
			e.appendChild(
				(g.spotlight2 = NewImg(d + "_spotlight2", "images/Zombies/DancingZombie/spotlight2" + a + ".png", "left:0;top:0;width:920px;height:60px;" + b))
			);
		};
	})(),
	BookHandPosition: "86% 72%",
	PicArr: (function () {
		var d = "images/Zombies/DancingZombie/";
		var c = $User.Browser.IE6 ? "_8" : "";
		var a = d + "spotlight" + c + ".png" + $Random;
		var b = d + "spotlight2" + c + ".png" + $Random;
		return [
			"images/Card/Zombies/DancingZombie.png",
			d + "0.gif",
			d + "DancingZombie.gif",
			d + "Attack.gif",
			d + "LostHead.gif",
			d + "LostHeadAttack.gif",
			d + "Head.gif" + $Random,
			d + "Die.gif" + $Random,
			d + "BoomDie.gif" + $Random,
			d + "SlidingStep.gif" + $Random,
			d + "Dancing.gif" + $Random,
			d + "Summon1.gif",
			d + "Summon2.gif",
			d + "Summon3.gif",
			d + "LostHeadSlidingStep.gif" + $Random,
			d + "LostHeadDancing.gif" + $Random,
			d + "LostHeadSummon.gif" + $Random,
			a,
			b,
		];
	})(),
	Produce:
		'<font color="#28325A">Any resemblance between Dancing Zombie<br>and persons living or dead is purely<br>coincidental.</font><p>Toughness: <font color="#CC241D">medium</font><br>Special: <font color="#CC241D">summons back-up dancers</font></p>Dancing Zombie\'s latest album,<br>"GrarrBRAINSarblarbl," is already<br>rocketing up the undead charts.',
	getSnowPea() {
		this.PlaySlowballAudio();
	},
	NormalDie() {
		var a = this;
		a.ResetBackupDancer(a);
		a.EleBody.src = a.PicArr[a.DieGif];
		oSym.addTask(250, ClearChild, [a.Ele]);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
	},
	ExplosionDie() {
		var a = this;
		a.ResetBackupDancer(a);
		a.EleBody.src = a.PicArr[a.BoomDieGif];
		oSym.addTask(300, ClearChild, [a.Ele]);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
	},
	DisappearDie() {
		this.ResetBackupDancer(this);
		ClearChild(this.Ele);
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
	},
	CrushDie() {
		var a = this;
		a.ResetBackupDancer(a);
		a.GoingDieHead(a.id, a.PicArr, a);
		ClearChild(a.Ele);
		a.HP = 0;
		delete $Z[a.id];
		a.PZ && oP.MonPrgs();
	},
	bedevil(b) {
		var a = b.id;
		b.ExchangeLR(b, 1);
		b.JudgeAttack = b.JudgeAttackH;
		b.PZ = 0;
		b.WalkDirection = 1;
		b.ZX = b.AttackedRX;
		b.ChkActs = b.ChkActs1;
		b.ChangeChkActsTo1(b, a, b.EleBody);
		b.ResetBackupDancer(b);
		(($(a + "_spotlightCon").style.left = "20px"), ($(a + "_spotlight2Con").style.left = "25px"));
		oP.MonPrgs();
	},
	ResetBackupDancer(f) {
		var g = f.ArDZ;
		var d = g.length;
		var c;
		var b;
		var e;
		var a = f.DZStep;
		while (d--) {
			if ((c = g[d]) && (b = c[0]) && (e = $Z[b]) && e.beAttacked) {
				if (a > 0) {
					switch (true) {
						case (e.FreeFreezeTime || e.FreeSetbodyTime) === 1:
							e.Speed = 0;
							break;
						case e.FreeSlowTime > 0:
							e.Speed = 1.75;
							break;
						default:
							e.Speed = 3.5;
					}
				}
			}
		}
		a > -1 &&
			oSym.addTask(
				f.DZStepT - oSym.Now,
				(o, j) => {
					var m = 4;
					var l;
					var k;
					var n;
					var h = "ChangeChkActsTo" + j;
					while (m--) {
						(l = o[m]) && (k = l[0]) && (n = $Z[k]) && n.beAttacked && ((n.DZStep = j), n[h](n, k, n.EleBody));
					}
				},
				[g, [1, 0][a]]
			);
	},
	BirthCallBack(d) {
		var b = d.delayT;
		var l = d.id;
		var a = (d.Ele = $(l));
		var c = 320;
		var i = oGd.$LF;
		var g = d.R;
		var s = g - 1;
		var n = g + 1;
		var e;
		var r;
		var q = LX - 60;
		var m = LX + 100;
		var k = LX - 130;
		var j = LX - 70;
		var h = LX + 30;
		var f = (d.ArDZ = [0, 0, 0, 0]);
		d.EleShadow = a.firstChild;
		d.EleBody = a.childNodes[1];
		s > 0 &&
			(e = i[s]) &&
			e !== 2 &&
			(f[0] = [
				"",
				s,
				function (o) {
					return o;
				},
				3 * s + 2,
				function (o) {
					return o - 70;
				},
				GetY(s) - 155,
			]);
		n <= oS.R &&
			(e = i[n]) &&
			e !== 2 &&
			(f[2] = [
				"",
				n,
				function (o) {
					return o;
				},
				3 * n + 2,
				function (o) {
					return o - 70;
				},
				GetY(n) - 155,
			]);
		e = 3 * g + 2;
		r = GetY(g) - 155;
		f[3] = [
			"",
			g,
			function (o) {
				return o - 60;
			},
			e,
			function (o) {
				return o - 130;
			},
			r,
		];
		f[1] = [
			"",
			g,
			function (o) {
				return o + 100;
			},
			e,
			function (o) {
				return o + 30;
			},
			r,
		];
		func = function (t, o) {
			var u = $Z[t];
			u && (u.ExchangeLR(d, 1), (u.DZMSpeed = 7.2), (u.DZStep = -1), (u.DZStepT = oSym.Now + 220), (u.FreeSetbodyTime = 0), SetBlock(o));
		};
		b ? (oSym.addTask(b, func, [l, a]), (c += b)) : func(l, a);
		oSym.addTask(
			c,
			(o) => {
				var t = $Z[o];
				t && t.beAttacked && !t.isAttacking && t.NormalAttack(o);
			},
			[d.id]
		);
	},
	ChkActs1(e, b, f, a) {
		var c;
		var d;
		!(e.FreeFreezeTime || e.FreeSetbodyTime)
			? (e.beAttacked && !e.isAttacking && e.JudgeAttack(),
				(c = e.id),
				!e.isAttacking
					? (e.AttackedLX += 3.5) > oS.W
						? (f.splice(a, 1), e.DisappearDie(), (d = 0))
						: ((e.ZX = e.AttackedRX += 3.5), (e.Ele.style.left = Math.ceil((e.X += 3.5)) + "px"), (d = 1))
					: (d = 1))
			: (d = 1);
		return d;
	},
	ChkTmp(c, b, d, a) {
		c.ChkSpeed(c);
		return 0;
	},
	ChkActs(g, d, h, c) {
		var e;
		var b;
		var a;
		var f;
		!(g.FreeFreezeTime || g.FreeSetbodyTime)
			? (g.beAttacked && !g.isAttacking && g.JudgeAttack(),
				(e = g.id),
				!g.isAttacking
					? (a = g.AttackedRX -= b = g.Speed) < -50
						? (h.splice(c, 1), g.DisappearDie(), (f = 0))
						: (a < 100 &&
								!g.PointZombie &&
								((g.PointZombie = 1),
								!oS.CardKind && (StopMusic(), PlaySound2("losemusic", false)),
								g.ChangeR({
									R: d,
									ar: [oS.R - 1],
									CustomTop: 400 - g.height + g.GetDY(),
								})),
							(g.ZX = g.AttackedLX -= b),
							(g.Ele.style.left = Math.floor((g.X -= b)) + "px"),
							(f = 1))
					: (f = 1))
			: (f = 1);
		g.ChkSpeed(g);
		return f;
	},
	ChkSpeed(g) {
		if (!g.DZStep) {
			return;
		}
		var h = g.ArDZ;
		var d = 4;
		var c;
		var b;
		var e;
		var a = g.OSpeed;
		var f = [];
		switch (true) {
			case (g.isAttacking || g.FreeFreezeTime || g.FreeSetbodyTime) === 1:
				a = 0;
				break;
			case g.FreeSlowTime > 0:
				a !== 1.75 && (a = 1.75);
		}
		while (d--) {
			if ((c = h[d]) && (b = c[0]) && (e = $Z[b]) && e.beAttacked) {
				f.push(e);
				switch (true) {
					case (e.isAttacking || e.FreeFreezeTime || e.FreeSetbodyTime) === 1:
						a = 0;
						break;
					case e.FreeSlowTime > 0:
						a !== 1.75 && (a = 1.75);
				}
			}
		}
		if (a !== g.DZMSpeed) {
			g.DZMSpeed = a;
			d = f.length;
			while (d--) {
				(e = f[d]).Speed !== a && (e.Speed = a);
			}
			g.Speed !== a && (g.Speed = a);
		}
	},
	AttackZombie(a) {
		this.ExchangeLR(this, 0);
		var b = this.id;
		this.isAttacking = 1;
		this.EleBody.src = this.PicArr[this.AttackGif];
		oSym.addTask(
			10,
			function callee(d, c) {
				var f = $Z[d];
				var e;
				f &&
					f.beAttacked &&
					!f.FreeFreezeTime &&
					!f.FreeSetbodyTime &&
					((e = $Z[c])
						? (e.getHit0(e, 10, 0), oSym.addTask(10, callee, [d, c]))
						: ((f.isAttacking = 0), (f.EleBody.src = f.PicArr[f.NormalGif]), f.TurnLeft(f)));
			},
			[b, a]
		);
	},
	ChkBackupDancer(h, g, f) {
		if (!h.PZ) {
			h.ChangeChkActsTo1(h, g, f);
			return;
		}
		var b = h.ArDZ;
		var d = 4;
		var j = 1;
		var c;
		var e;
		var a;
		while (d--) {
			(e = b[d]) && (!(c = e[0]) || !(a = $Z[c]) || (a.PZ ? false : ((e[0] = ""), true))) && (d = j = 0);
		}
		!h.isAttacking && j ? (f.src = h.PicArr[10]) : h.Summon(h, g);
		h.ChangeChkActsTo0(h, g, f);
	},
	ChangeChkActsTo0(g, e, a) {
		if (!g.PZ) {
			g.ChangeChkActsTo1(g, e, a);
			return;
		}
		var d = 4;
		var h = g.ArDZ;
		var c;
		var b;
		var f;
		while (d--) {
			(b = h[d]) &&
				(c = b[0]) &&
				(f = $Z[c]) &&
				f.beAttacked &&
				((f.LostHeadGif = 10), (f.NormalGif = 9), !f.isAttacking && (f.EleBody.src = f.PicArr[9]), (f.Speed = 0));
		}
		g.LostHeadGif = 15;
		g.NormalGif = 10;
		g.Speed = g.DZMSpeed = g.DZStep = 0;
		g.DZStepT = oSym.Now + 200;
		oSym.addTask(
			200,
			(j, i) => {
				var k = $Z[j];
				k && k.beAttacked && k.ChangeChkActsTo1(k, j, i);
			},
			[e, a]
		);
	},
	ChangeChkActsTo1(g, e, a) {
		var d = 4;
		var h = g.ArDZ;
		var c;
		var b;
		var f;
		while (d--) {
			(b = h[d]) &&
				(c = b[0]) &&
				(f = $Z[c]) &&
				f.beAttacked &&
				((f.LostHeadGif = 4), (f.NormalGif = 2), !f.isAttacking && (f.EleBody.src = f.PicArr[2]));
		}
		g.LostHeadGif = 4;
		g.NormalGif = 2;
		g.DZStep = 1;
		g.DZStepT = oSym.Now + 220;
		!g.isAttacking && (a.src = g.PicArr[2]);
		g.PZ &&
			oSym.addTask(
				220,
				(j, i) => {
					var k = $Z[j];
					k && k.beAttacked && k.ChkBackupDancer(k, j, i);
				},
				[e, a]
			);
	},
	TurnLeft(c) {
		var a = CZombies.prototype;
		var b = c.id;
		c.AttackZombie = a.AttackZombie;
		c.NormalAttack = a.NormalAttack;
		c.OSpeed = 3.5;
		!(c.FreeSlowTime || c.FreeFreezeTime || c.FreeSetbodyTime) && (c.Speed = 3.5);
		c.getSnowPea = OrnNoneZombies.prototype.getSnowPea;
		c.getFreeze = CZombies.prototype.getFreeze;
		oSym.addTask(
			20,
			(d, e) => {
				$Z[d] &&
					e.beAttacked &&
					(e.addSpotlight(d, e, e.Ele),
					oSym.addTask(
						200,
						function callee(g, f, i, h, k) {
							var j = $Z[g];
							j &&
								(h > -736 ? (h -= 184) : (h = 0),
								(f.style.left = h + "px"),
								k > -736 ? (k -= 184) : (k = 0),
								(i.style.left = k + "px"),
								oSym.addTask(100, callee, [g, f, i, h, k]));
						},
						[d, e.spotlight, e.spotlight2, 0, 0]
					),
					oSym.addTask(
						200,
						(h, g) => {
							var f;
							$Z[g] &&
								h.beAttacked &&
								((f = h.EleBody), !h.isAttacking ? (f.src = h.PicArr[10]) : (h.isAttacking = 0), h.ChangeChkActsTo0(h, g, f));
						},
						[e, d]
					));
			},
			[b, c]
		);
		c.Summon(c, b);
	},
	NormalAttack(a) {
		var b = $Z[a];
		b.ExchangeLR(b, 0);
		b.TurnLeft(b);
	},
	Summon(d, c) {
		d.LostHeadGif = 16;
		var a = d.EleBody;
		var b = d.ChkActs;
		d.ChkActs = d.ChkTmp;
		d.ChkTmp = b;
		a.src = "images/Zombies/DancingZombie/Summon1.gif";
		PlaySound2("dancer");
		oSym.addTask(
			10,
			(f, e) => {
				var g = $Z[f];
				g &&
					g.beAttacked &&
					((e.src = "images/Zombies/DancingZombie/Summon2.gif"),
					oSym.addTask(
						// zombie existed here
						10,
						(t, s, x) => {
							var h = $Z[t];
							if (!h) {
								return;
							}
							var v = h.ZX;
							var m = h.ArDZ;
							var n = [];
							var k = "images/Zombies/BackupDancer/Mound.gif" + $Random + Math.random();
							var r = 4;
							var w = [];
							var u = [];
							var o = 0;
							var q;
							var l;
							if (h.beAttacked) {
								s.src = "images/Zombies/DancingZombie/Summon3.gif";
								while (r--) {
									(q = m[r]) &&
										(!(l = q[0]) || !$Z[l]) &&
										((u[o] = (w[o] = new oBackupDancer()).CustomBirth(q[1], q[2](v), 100, (q[0] = "Z_" + Math.random()))),
										n.push(NewImg("", k, "z-index:" + q[3] + ";left:" + q[4](v) + "px;top:" + q[5] + "px", EDPZ)),
										++o);
								}
								oSym.addTask(
									220,
									function () {
										var i = arguments.length;
										while (i--) {
											ClearChild(arguments[i]);
										}
									},
									n
								);
								oSym.addTask(
									110,
									(A, y, z, i) => {
										var B = $Z[A];
										B &&
											B.beAttacked &&
											(oP.AppearUP(y, z, i),
											oSym.addTask(
												100,
												(D, C) => {
													var E = $Z[D];
													if (E && E.beAttacked) {
														return;
													}
													var j = C.length;
													var E;
													while (j--) {
														(E = C[j]).ChangeChkActsTo0(E, E.id, E.EleBody);
													}
												},
												[A, z]
											));
									},
									[t, u, w, o]
								);
								oSym.addTask(
									200,
									(y, i) => {
										var z = $Z[y];
										var j;
										z && z.beAttacked && ((j = z.ChkActs), (z.ChkActs = z.ChkTmp), (z.ChkTmp = j));
									},
									[t, s]
								);
							}
						},
						[f, e]
					));
			},
			[c, a]
		);
	},
});
