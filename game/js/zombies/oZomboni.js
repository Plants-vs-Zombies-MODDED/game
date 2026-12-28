import { OrnNoneZombies } from "./OrnNoneZombies.js";
export var oZomboni = (function () {
	var a = function (d, b) {
		var c = d.HP;
		switch (true) {
			case (d.HP = c -= b) < 200:
				d.GoingDie();
				d.getHit0 = d.getHit1 = d.getHit2 = d.getHit3 = function () {};
				return;
			case c < 391:
				d.EleBody.src = "images/Zombies/Zomboni/3.gif";
				break;
			case c < 871:
				d.EleBody.src = "images/Zombies/Zomboni/2.gif";
		}
		d.SetAlpha(d, d.EleBody, 50, 0.5);
		oSym.addTask(
			10,
			(f, e) => {
				(e = $Z[f]) && e.SetAlpha(e, e.EleBody, 100, 1);
			},
			[d.id]
		);
	};
	return InheritO(OrnNoneZombies, {
		EName: "oZomboni",
		CName: "Zomboni",
		HP: 1350,
		Lvl: 3,
		StandGif: 2,
		AlmanacGif: 2,
		DieGif: 6,
		BoomDieGif: 7,
		BookHandPosition: "40% 35%",
		width: 464,
		height: 364,
		GetDTop: 104,
		beAttackedPointL: 140,
		beAttackedPointR: 290,
		BreakPoint: 200,
		SunNum: 350,
		GetDY() {
			return 0;
		},
		OSpeed: 2.5,
		Speed: 2.5,
		AKind: 2,
		Attack: 50,
		Produce:
			'<font color="#28325A">The Zomboni applies ice, steam and<br>pressure to your plants.</font><p>Toughness: <font color="#CC241D">high</font><br>Special: <font color="#CC241D">crushes plants, leaves an ice trail</font></p>Often mistaken for a zombie driving an<br>ice machine, the Zomboni is a totally<br>different life-form more closely related<br>to a space ogre than a zombie.',
		BookHandBack: "Ice",
		BookHandPosition: "32% 52%",
		PicArr: (function () {
			var b = "images/Zombies/Zomboni/";
			return [
				"images/Card/Zombies/Zomboni.png",
				b + "0.gif",
				b + "1.gif",
				b + "2.gif",
				b + "3.gif",
				b + "4.gif",
				b + "5.gif" + $Random,
				b + "BoomDie.gif" + $Random,
				b + "ice.png",
				b + "ice_cap.png",
			];
		})(),
		AudioArr: ["zamboni", "explosion"],
		BirthCallBack(h) {
			var g = h.delayT;
			var e = h.id;
			var c = (h.Ele = $(e));
			var d = h.R;
			var f;
			var b = oGd.$Ice;
			h.EleShadow = c.firstChild;
			h.EleBody = c.childNodes[1];
			!b[d]
				? ((f = NewEle("dIceCar" + d, "div", "position:absolute;z-index:1;left:145px;top:" + (GetY(d) - 65) + "px;width:800px;height:72px", 0, EDPZ)),
					NewImg(
						"",
						"images/interface/blank.png",
						"position:absolute;clip:rect(0,auto,auto,800px);width:800px;height:72px;left:5px;background:url(images/Zombies/Zomboni/ice.png) repeat-x",
						f
					),
					NewImg("", "images/Zombies/Zomboni/ice_cap.png", "position:absolute;display:none;left:0", f),
					(b[d] = [1, 11, h.AttackedLX]))
				: ++b[d][0];
			g
				? oSym.addTask(
						g,
						(j, i) => {
							var k = $Z[j];
							k && ((k.FreeSetbodyTime = 0), SetBlock(i), PlaySound2("zamboni"));
						},
						[e, c]
					)
				: (SetBlock(c), PlaySound2("zamboni"));
		},
		ChkActs(e, j, q, k) {
			var b;
			var r;
			var m;
			var g;
			var n = oGd.$Ice[j];
			var d;
			var h;
			var f;
			var c;
			var l = $("dIceCar" + j);
			e.JudgeAttack();
			(r = e.AttackedRX -= b = e.Speed) < -50
				? (q.splice(k, 1), e.DisappearDie(), (m = 0))
				: (r < 100 &&
						!e.PointZombie &&
						((e.PointZombie = 1),
						!oS.CardKind && (StopMusic(), PlaySound2("losemusic", false)),
						e.ChangeR({
							R: j,
							ar: [oS.R - 1],
							CustomTop: 400 - e.height + e.GetDY(),
						})),
					(e.ZX = e.AttackedLX -= b),
					(e.Ele.style.left = Math.floor((e.X -= b)) + "px"),
					(m = 1));
			d = e.X;
			h = d + 250;
			f = d + 100;
			c = GetC(h);
			c > -1 && c < n[1] && ((oGd.$Crater[j + "_" + c] = 1), (n[1] = c));
			h > 120 &&
				h < n[2] &&
				((n[2] = h), (l.firstChild.style.clip = "rect(0,auto,auto," + f + "px)"), (l.childNodes[1].style.left = Math.max(0, f) + "px"));
			GetC(e.AttackedLX) > 5 && (e.OSpeed = e.Speed -= 0.005);
			return m;
		},
		ChkActs1(f, d, g, c) {
			var b;
			var e;
			f.JudgeAttack();
			(f.AttackedLX += b = f.Speed) > oS.W
				? (g.splice(c, 1), f.DisappearDie(), (e = 0))
				: ((f.ZX = f.AttackedRX += b), (f.Ele.style.left = Math.ceil((f.X += b)) + "px"), (e = 1));
			return e;
		},
		getPea(c, b) {
			PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
			c.getHit0(c, b);
		},
		getFirePea(c, b) {
			PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
			c.getHit0(c, b);
		},
		getSnowPea(c, b) {
			PlaySound2(["shieldhit", "shieldhit2"][Math.floor(Math.random() * 2)]);
			c.getHit0(c, b);
		},
		getFirePeaSputtering() {},
		getFreeze(c, b) {
			c.getHit0(c, 20);
		},
		getShadow(b) {
			return "left:" + (b.beAttackedPointL - 10) + "px;top:" + (b.height - 22) + "px";
		},
		getHit: a,
		getHit0: a,
		getHit1: a,
		getHit2: a,
		getHit3: a,
		GoingDie() {
			var b = this;
			b.beAttacked = 0;
			b.AutoReduceHP(b.id);
		},
		NormalDie() {
			var b = this;
			PlaySound2("explosion");
			b.EleBody.src = b.PicArr[b.DieGif];
			oSym.addTask(70, ClearChild, [b.Ele]);
			b.HP = 0;
			delete $Z[b.id];
			b.JudgeIce();
			b.PZ && oP.MonPrgs();
		},
		DisappearDie() {
			var b = this;
			ClearChild(b.Ele);
			b.HP = 0;
			delete $Z[b.id];
			b.JudgeIce();
			b.PZ && oP.MonPrgs();
		},
		ExplosionDie() {
			var b = this;
			b.EleBody.src = b.PicArr[b.BoomDieGif];
			oSym.addTask(300, ClearChild, [b.Ele]);
			b.HP = 0;
			delete $Z[b.id];
			b.JudgeIce();
			b.PZ && oP.MonPrgs();
		},
		CrushDie() {
			this.NormalDie();
		},
		JudgeIce() {
			var d = this;
			var b = d.R;
			var e = $("dIceCar" + b);
			var c = oGd.$Ice[b];
			e && e.childNodes[1] && SetBlock(e.childNodes[1]);
			--c[0] <= 0 &&
				oSym.addTask(
					3e3,
					(k, h) => {
						var j = oGd.$Ice[h];
						var g;
						var f = oGd.$Crater;
						if (j && j[0] <= 0 && k) {
							ClearChild(k);
							g = j[1];
							while (g < 11) {
								delete f[h + "_" + g++];
								delete oGd.$Ice[h];
							}
						}
					},
					[e, b]
				);
		},
		flatTire() {
			var b = this;
			b.EleBody.src = "images/Zombies/Zomboni/4.gif";
			b.beAttacked = 0;
			b.HP = 0;
			b.getHit0 = b.getHit1 = b.getHit2 = b.getHit3 = function () {};
			b.ChkActs = b.ChkActs1 = function () {};
			oSym.addTask(
				290,
				(e, c) => {
					var d = $Z[e];
					d && d.NormalDie();
				},
				[b.id, b.EleBody]
			);
		},
		JudgeAttack() {
			var f = this;
			var c = f.ZX;
			var d = f.R + "_";
			var e = GetC(c);
			var g = oGd.$;
			var b;
			(b = f.JudgeLR(f, d, e, c, g) || f.JudgeSR(f, d, e, c, g)) && f.NormalAttack(b[0], b[1]);
		},
		JudgeLR(e, c, d, b, f) {
			return d > 10 || d < 1
				? false
				: (function () {
						c += --d + "_";
						var g = 3;
						var h;
						while (g--) {
							if ((h = f[c + g])) {
								return h.AttackedRX >= b && h.AttackedLX <= b ? [e.id, h.id] : false;
							}
						}
					})();
		},
		JudgeSR(e, c, d, b, f) {
			return d > 9
				? false
				: (function () {
						c += d + "_";
						var g = 3;
						var h;
						while (g--) {
							if ((h = f[c + g])) {
								return h.AttackedRX >= b && h.AttackedLX <= b ? [e.id, h.id] : false;
							}
						}
					})();
		},
		NormalAttack(c, b) {
			var d = $Z[c];
			$P[b].getHurt(d, 2, d.Attack);
		},
		getThump() {
			this.NormalDie();
		},
	});
})();
