import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oBackupDancer = InheritO(OrnNoneZombies, {
	EName: "oBackupDancer",
	CName: "Backup Dancer",
	OSpeed: 3.5,
	Speed: 3.5,
	Lvl: 1,
	StandGif: 9,
	CanSelect: 0,
	width: 126,
	height: 152,
	beAttackedPointL: 50,
	beAttackedPointR: 95,
	Speed: 3.5,
	OSpeed: 3.5,
	BookHandPosition: "60% 77.5%",
	PicArr: (function () {
		var a = "images/Zombies/BackupDancer/";
		return [
			"images/Card/Zombies/BackupDancer.png",
			a + "0.gif",
			a + "BackupDancer.gif",
			a + "Attack.gif",
			a + "LostHead.gif",
			a + "LostHeadAttack.gif",
			a + "Head.gif" + $Random,
			a + "Die.gif" + $Random,
			a + "BoomDie.gif" + $Random,
			a + "Dancing.gif" + $Random,
			a + "LostHeadDancing.gif" + $Random,
			a + "Mound.gif" + $Random,
		];
	})(),
	bedevil(a) {
		a.ExchangeLR(a, 1);
		a.JudgeAttack = a.JudgeAttackH;
		a.PZ = 0;
		a.WalkDirection = 1;
		a.ZX = a.AttackedRX;
		a.ChkActs = a.ChkActs1;
		a.Speed = 3.5;
		a.ChangeChkActsTo1(a, a.id, a.EleBody);
		oP.MonPrgs();
	},
	getSlow(f, d, e) {
		var b = oSym.Now + e;
		var c = f.FreeSlowTime;
		var a = 0;
		switch (true) {
			case !c:
				f.PlaySlowballAudio();
				f.Attack = 50;
				f.FreeSlowTime = b;
				a = 1;
				break;
			case c < b:
				f.PlayNormalballAudio();
				f.FreeSlowTime = b;
				a = 1;
		}
		a &&
			oSym.addTask(
				e,
				(h, g) => {
					var i = $Z[h];
					i && i.FreeSlowTime === g && ((i.FreeSlowTime = 0), (i.Attack = 100));
				},
				[d, b]
			);
	},
	getFreeze(b, a) {
		b.beAttacked && b.getHit0(b, 20, 0);
		oSym.addTask(
			400,
			(e, d, c) => {
				ClearChild(c);
				var f = $Z[e];
				f &&
					f.FreeFreezeTime === d &&
					((f.FreeFreezeTime = 0),
					(f.Attack = 50),
					!f.FreeSetbodyTime && f.isAttacking && f.JudgeAttack(),
					oSym.addTask(
						1500,
						(h, g) => {
							var i = $Z[h];
							i && i.FreeSlowTime === g && ((i.FreeSlowTime = 0), (i.Attack = 100));
						},
						[e, (f.FreeSlowTime = oSym.Now + 1500)]
					));
			},
			[a, (b.FreeFreezeTime = oSym.Now + 400), NewImg("icetrap_" + Math.random(), "images/Plants/IceShroom/icetrap.gif", b.getShadow(b), b.Ele)]
		);
	},
	CustomBirth(g, d, a, b, j) {
		var e = this;
		var c = GetY(g) + e.GetDY();
		var f = c - e.height;
		var i = e.beAttackedPointL;
		var h = e.beAttackedPointR;
		e.AttackedRX = (e.X = (e.ZX = e.AttackedLX = d - (h - i) * 0.5) - i) + h;
		e.R = g;
		(e.delayT = a) && (e.FreeSetbodyTime = oSym.Now);
		return e.getHTML((e.id = b), e.X, (e.pixelTop = f), (e.zIndex = 3 * g + 1), "none", j || 0, e.height + "px", e.PicArr[e.StandGif]);
	},
	Produce:
		'<font color="#28325A">These zombies appear in sets of four<br>whenever Dancing Zombie rocks out.</font><p>Toughness: <font color="#CC241D">low</font></p>Backup Dancer Zombie spent six years<br>perfecting his art at the Chewliard<br>Performing Arts School in Zombie New<br>York City.',
	BirthCallBack(e) {
		var d = e.delayT;
		var c = e.id;
		var b = (e.Ele = $(c));
		var a = (e.EleBody = b.childNodes[1]);
		e.EleShadow = b.firstChild;
		oSym.addTask(
			d,
			(g, f) => {
				var h = $Z[g];
				h && ((h.FreeSetbodyTime = 0), SetBlock(f));
			},
			[c, b]
		);
	},
	ChangeChkActsTo0(c, b, a) {
		if (!c.PZ) {
			c.ChangeChkActsTo1(c, b, a);
			return;
		}
		c.LostHeadGif = 10;
		c.NormalGif = 9;
		!c.isAttacking && (a.src = c.PicArr[9]);
		c.Speed = c.DZStep = 0;
		oSym.addTask(
			200,
			(e, d) => {
				var f = $Z[e];
				f && f.beAttacked && f.ChangeChkActsTo1(f, e, d);
			},
			[b, a]
		);
	},
	ChangeChkActsTo1(c, b, a) {
		c.LostHeadGif = 4;
		c.NormalGif = 2;
		c.DZStep = 1;
		!c.isAttacking && (a.src = c.PicArr[2]);
		c.PZ &&
			oSym.addTask(
				220,
				(e, d) => {
					var f = $Z[e];
					f && f.beAttacked && f.ChangeChkActsTo0(f, e, d);
				},
				[b, a]
			);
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
	ChkSpeed(b) {
		if (!b.DZStep) {
			return;
		}
		var a = b.Speed;
		switch (true) {
			case (b.FreeFreezeTime || b.FreeSetbodyTime) === 1:
				a && (b.Speed = 0);
				break;
			case b.FreeSlowTime > 0:
				a !== 1.75 && (b.Speed = 1.75);
				break;
			default:
				a !== 3.5 && (b.Speed = 3.5);
		}
	},
});
