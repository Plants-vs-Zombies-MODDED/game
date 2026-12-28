import { OrnNoneZombies } from "./OrnNoneZombies.js";
import { CZombies } from "./CZombies.js";
export var oAquaticZombie = InheritO(OrnNoneZombies, {
	StandGif: 4,
	AttackGif: 5,
	HeadGif: 6,
	DieGif: 7,
	WalkGif0: 2,
	WalkGif1: 3,
	CanPass(b, a) {
		return a === 2;
	},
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
	ChkActsL1(f, e, g, d) {
		var c;
		var a;
		var b = f.id;
		!(f.FreeFreezeTime || f.FreeSetbodyTime) &&
			((f.AttackedRX -= c = f.Speed), (LX = f.ZX = f.AttackedLX -= c), (f.Ele.style.left = Math.floor((f.X -= c)) + "px"));
		f.AttackedLX < GetX(9) &&
			(PlaySound2("zombie_entering_water"),
			(f.WalkStatus = 1),
			(f.EleBody.src = f.PicArr[(f.NormalGif = f.WalkGif1)]),
			SetHidden(f.EleShadow),
			NewEle(
				(a = b + "_splash"),
				"div",
				"position:absolute;background:url(images/interface/splash.png);left:61px;top:" + (f.height - 88) + "px;width:97px;height:88px;over-flow:hidden",
				0,
				f.Ele
			),
			(f.ChkActs = f.ChkActsL2),
			ImgSpriter(
				a,
				b,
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
				(h, i) => {
					ClearChild($(h));
				}
			));
		return 1;
	},
	ChkActsL2(d, c, e, b) {
		var a;
		!(d.FreeFreezeTime || d.FreeSetbodyTime) &&
			(d.beAttacked && !d.isAttacking && d.JudgeAttack(),
			!d.isAttacking && ((d.AttackedRX -= a = d.Speed), (d.ZX = d.AttackedLX -= a), (d.Ele.style.left = Math.floor((d.X -= a)) + "px")));
		d.AttackedLX < GetX(0) &&
			((d.WalkStatus = 0), (d.EleBody.src = d.PicArr[(d.NormalGif = d.WalkGif0)]), SetVisible(d.EleShadow), (d.ChkActs = d.ChkActsL3));
		return 1;
	},
	ChkActsL3: CZombies.prototype.ChkActs,
	ChkActs1(d, c, e, b) {
		var a;
		!(d.FreeFreezeTime || d.FreeSetbodyTime) &&
			(d.beAttacked && !d.isAttacking && d.JudgeAttack(),
			!d.isAttacking && ((d.AttackedLX += a = d.Speed), (d.ZX = d.AttackedRX += a), (d.Ele.style.left = Math.ceil((d.X += a)) + "px")));
		d.AttackedLX > GetX(9) &&
			((d.WalkStatus = 0), (d.EleBody.src = d.PicArr[(d.NormalGif = d.WalkGif0)]), SetVisible(d.EleShadow), (d.ChkActs = d.ChkActs2));
		return 1;
	},
	ChkActs2(e, c, f, b) {
		var a;
		var d;
		!(e.FreeFreezeTime || e.FreeSetbodyTime)
			? (e.beAttacked && !e.isAttacking && e.JudgeAttack(),
				!e.isAttacking
					? (e.AttackedLX += a = e.Speed) > oS.W
						? (f.splice(b, 1), e.DisappearDie(), (d = 0))
						: ((e.ZX = e.AttackedRX += a), (e.Ele.style.left = Math.ceil((e.X += a)) + "px"), (d = 1))
					: (d = 1))
			: (d = 1);
		return d;
	},
	ExchangeLR(d, b) {
		var c = d.width;
		var f = d.beAttackedPointL;
		var a = d.beAttackedPointR;
		var e = d.Ele;
		e.style.left = (d.X = d.AttackedLX - (d.beAttackedPointL = c - a)) + "px";
		d.beAttackedPointR = c - f;
		d.EleShadow.style.cssText = "visibility:hidden;left:" + (d.beAttackedPointL - 10) + "px;top:" + (d.height - 22) + "px";
		d.ExchangeLR2(d, d.EleBody, b);
	},
	GoingDie() {
		var b = this;
		var c = b.id;
		var a = b.PicArr;
		b.EleBody.src = a[7];
		b.GoingDieHead(c, a, b);
		b.beAttacked = 0;
		b.FreeFreezeTime = b.FreeSetbodyTime = b.FreeSlowTime = 0;
		b.AutoReduceHP(c);
	},
	AutoReduceHP(a) {
		oSym.addTask(
			100,
			function callee(c) {
				var b = $Z[c];
				b && ((b.HP -= 60) < 1 ? (b.NormalDie(), oSym.addTask(50, ClearChild, [b.Ele])) : oSym.addTask(100, callee, [c]));
			},
			[a]
		);
	},
	ExplosionDie() {
		ClearChild(this.Ele);
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
	},
	DisappearDie() {
		ClearChild(this.Ele);
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
	},
	CrushDie() {
		ClearChild(this.Ele);
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
	},
	NormalDie() {
		this.HP = 0;
		delete $Z[this.id];
		this.PZ && oP.MonPrgs();
	},
});
