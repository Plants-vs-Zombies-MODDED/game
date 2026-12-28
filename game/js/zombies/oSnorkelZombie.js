import { oDuckyTubeZombie1 } from "./oDuckyTubeZombie1.js";
export var oSnorkelZombie = InheritO(oDuckyTubeZombie1, {
	EName: "oSnorkelZombie",
	CName: "Snorkel Zombie",
	Lvl: 1,
	SunNum: 75,
	width: 143,
	height: 200,
	beAttackedPointL: 40,
	beAttackedPointR: 100,
	OSpeed: 3.2,
	Speed: 3.2,
	Altitude: 1,
	AlmanacGif: 4,
	BirthCallBack(g) {
		var e = g.delayT;
		var c = g.id;
		var b = (g.Ele = $(c));
		var d = g.AttackedLX;
		var f;
		var a;
		var h;
		f = g.EleShadow = b.firstChild;
		g.EleBody = b.childNodes[1];
		switch (true) {
			case d > GetX(9):
				g.ChkActs = g.ChkActsL1;
				g.WalkStatus = 0;
				break;
			case d < GetX(0):
				g.ChkActs = g.ChkActsL3;
				g.WalkStatus = 0;
				break;
			default:
				g.ChkActs = g.ChkActsL2;
				g.WalkStatus = 1;
				g.EleBody.src = g.PicArr[(g.NormalGif = g.WalkGif1)];
				SetHidden(f);
				NewEle(
					(a = c + "_splash"),
					"div",
					"position:absolute;background:url(images/interface/splash.png);left:61px;top:" +
						(g.height - 88) +
						"px;width:97px;height:88px;over-flow:hidden",
					0,
					b
				);
				ImgSpriter(
					a,
					c,
					[
						["0 0", 9, 1],
						["-97px 0", 9, 2],
						["-194px 0", 9, 3],
						["-291px 0", 9, 4],
						["-388px 0", 9, 5],
						["-485px 0", 9, 6],
						["-582px 0", 9, 7],
						["-679px 0", 9, -1],
					],
					0,
					(i, j) => {
						ClearChild($(i));
					}
				);
		}
		e
			? oSym.addTask(
					e,
					(j, i) => {
						var k = $Z[j];
						k && ((k.FreeSetbodyTime = 0), SetBlock(i));
					},
					[c, b]
				)
			: SetBlock(b);
	},
	Produce:
		'<font color="#28325A">Snorkel zombies can swim underwater.</font><p>Toughness: <font color="#CC241D">low</font><br>Special: <font color="#CC241D">submerges to avoid attacks</font><br><font color="#0ca1db">Only appears in the pool</font></p>Zombies don\'t breathe. They don\'t need<br>air. So why does Snorkel Zombie need a<br>snorkel to swim underwater?<br>Answer: peer pressure.',
	JumpTime: 40,
	getShadow(a) {
		return "left:" + a.beAttackedPointL + "px;top:" + (a.height - 45) + "px";
	},
	BookHandPosition: "68% 15px",
	PicArr: (function () {
		var a = "images/Zombies/SnorkelZombie/";
		return [
			"images/Card/Zombies/SnorkelZombie.png",
			a + "0.gif",
			a + "Walk1.gif",
			a + "Walk2.gif",
			a + "1.gif",
			a + "Attack.gif",
			a + "Head.gif" + $Random,
			a + "Die.gif" + $Random,
			a + "Jump.gif" + $Random,
			a + "Risk.gif" + $Random,
			a + "Sink.gif" + $Random,
		];
	})(),
	AudioArr: ["zombie_entering_water"],
	Jump(a) {
		a.beAttacked &&
			(PlaySound2("zombie_entering_water"),
			(a.Altitude = 2),
			SetHidden(a.EleShadow),
			(a.EleBody.src = a.PicArr[8]),
			oSym.addTask(
				160,
				(c, b) => {
					$Z[c] &&
						b.beAttacked &&
						((b.WalkStatus = 1),
						(b.Altitude = 0),
						(b.OSpeed = b.Speed = 2),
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
	ChkActsL2(d, c, e, b) {
		var a;
		!(d.FreeFreezeTime || d.FreeSetbodyTime) &&
			(d.AttackedLX > GetX(0)
				? (d.beAttacked && !d.isAttacking && d.JudgeAttack(),
					!d.isAttacking && ((d.AttackedRX -= a = d.Speed), (d.ZX = d.AttackedLX -= a), (d.Ele.style.left = Math.floor((d.X -= a)) + "px")))
				: d.beAttacked &&
					((d.WalkStatus = 0),
					(d.Altitude = 1),
					(d.EleBody.src = d.PicArr[(d.NormalGif = d.WalkGif0)]),
					SetVisible(d.EleShadow),
					(d.ChkActs = d.ChkActsL3)));
		return 1;
	},
	JudgeAttack() {
		var e = this;
		var b = e.ZX;
		var c = e.R + "_";
		var d = GetC(b);
		var g = oGd.$;
		var a;
		var f = e.id;
		(a = e.JudgeLR(e, c, d, b, g) || e.JudgeSR(e, c, d, b, g))
			? !e.isAttacking
				? ((e.isAttacking = 1),
					(e.EleBody.src = e.PicArr[9]),
					oSym.addTask(
						50,
						(i, h) => {
							$Z[i] && h.beAttacked && ((h.EleBody.src = h.PicArr[h.AttackGif]), (h.Altitude = 1), h.NormalAttack(a[0], a[1]));
						},
						[f, e]
					))
				: e.NormalAttack(a[0], a[1])
			: e.isAttacking &&
				((e.EleBody.src = e.PicArr[10]),
				(e.Altitude = 0),
				oSym.addTask(
					70,
					(i, h) => {
						$Z[i] && h.beAttacked && ((h.isAttacking = 0), (h.EleBody.src = h.PicArr[h.NormalGif]));
					},
					[f, e]
				));
	},
	NormalAttack(b, a) {
		oSym.addTask(
			100,
			(d, c) => {
				var f = $Z[d];
				var e;
				f && f.beAttacked && !f.FreeFreezeTime && !f.FreeSetbodyTime && ((e = $P[c]) && e.getHurt(f, 0, 100), f.JudgeAttack());
			},
			[b, a]
		);
	},
	JudgeAttackH() {
		var c = this;
		var b = oZ.getZ0(c.ZX, c.R);
		var d = c.id;
		var a;
		b && b.beAttacked && b.AttackedLX < 900 && b.Altitude < 2
			? !c.isAttacking
				? ((c.isAttacking = 1),
					(c.EleBody.src = c.PicArr[9]),
					(a = b.id),
					!b.isAttacking && b.AttackZombie2(b, a, d),
					oSym.addTask(
						50,
						(g, h, f, e) => {
							$Z[h] &&
								g.beAttacked &&
								($Z[e] && f.beAttacked ? ((g.EleBody.src = g.PicArr[g.AttackGif]), (g.Altitude = 1), g.AttackZombie(h, e)) : g.JudgeAttackH());
						},
						[c, d, b, a]
					))
				: c.AttackZombie(d, a)
			: c.isAttacking &&
				((c.EleBody.src = c.PicArr[10]),
				(c.Altitude = 0),
				oSym.addTask(
					70,
					(f, e) => {
						$Z[f] && e.beAttacked && ((e.isAttacking = 0), (e.EleBody.src = e.PicArr[e.NormalGif]));
					},
					[d, c]
				));
	},
	AttackZombie2(c, b, a) {
		c.isAttacking = 1;
		c.EleBody.src = c.PicArr[9];
		oSym.addTask(
			50,
			(g, e, d, f) => {
				$Z[e] &&
					g.beAttacked &&
					((f = $Z[d]) && f.beAttacked
						? ((g.EleBody.src = g.PicArr[g.AttackGif]),
							(g.Altitude = 1),
							oSym.addTask(
								10,
								function callee(k, i, j, h) {
									$Z[i] &&
										k.beAttacked &&
										!k.FreeFreezeTime &&
										!k.FreeSetbodyTime &&
										($Z[h] && j.beAttacked
											? (j.getHit0(j, 10, 0), oSym.addTask(10, callee, [k, i, j, h]))
											: ((k.EleBody.src = k.PicArr[10] + Math.random()),
												(k.Altitude = 0),
												oSym.addTask(
													70,
													(l, m) => {
														$Z[l] && m.beAttacked && ((m.isAttacking = 0), (m.EleBody.src = m.PicArr[m.NormalGif]));
													},
													[i, k]
												)));
								},
								[g, e, f, d]
							))
						: ((g.EleBody.src = g.PicArr[10]),
							(g.Altitude = 0),
							oSym.addTask(
								70,
								(h, i) => {
									$Z[h] && i.beAttacked && ((i.isAttacking = 0), (i.EleBody.src = i.PicArr[i.NormalGif]));
								},
								[e, g]
							)));
			},
			[c, b, a]
		);
	},
	AutoReduceHP(a) {
		oSym.addTask(
			100,
			function callee(c) {
				var b = $Z[c];
				b && ((b.HP -= 60) < 1 ? (b.NormalDie(), oSym.addTask(200, ClearChild, [b.Ele])) : oSym.addTask(100, callee, [c]));
			},
			[a]
		);
	},
});
