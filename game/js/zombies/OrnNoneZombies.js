import { CZombies } from "./CZombies.js";
export var OrnNoneZombies = (function () {
	var a = function (c, b) {
		if ((c.HP -= b) < c.BreakPoint) {
			c.GoingDie(c.PicArr[[c.LostHeadGif, c.LostHeadAttackGif][c.isAttacking]]);
			c.getHit0 = c.getHit1 = c.getHit2 = c.getHit3 = function () {};
			return;
		}
		c.SetAlpha(c, c.EleBody, 50, 0.5);
		oSym.addTask(
			10,
			(e, d) => {
				(d = $Z[e]) && d.SetAlpha(d, d.EleBody, 100, 1);
			},
			[c.id]
		);
	};

	return InheritO(CZombies, {
		getHit: a,
		getHit0: a,
		getHit1: a,
		getHit2: a,
		getHit3: a,
		getPea(e, b, c) {
			e.PlayNormalballAudio();
			e.getHit0(e, b, c);
		},
		getFirePea(g, c, j) {
			g.PlayFireballAudio();
			(g.FreeSlowTime || g.FreeFreezeTime) && ((g.Speed = g.OSpeed), (g.FreeSlowTime = 0), (g.FreeFreezeTime = 0));
			g.Attack = 100;
			var f = g.AttackedLX;
			var h = g.AttackedRX;
			var b = oZ.getArZ(f, f + 40, g.R);
			var e = b.length;
			while (e--) {
				b[e].getFirePeaSputtering();
			}
			g.getHit0(g, c, j);
		},
		getFirePeaSputtering() {
			this.getHit0(this, 13);
		},
		getSnowPea(f, c, g) {
			var e = f.FreeSlowTime;
			var b = oSym.Now + 1e3;
			e === 0 ? (f.PlaySlowballAudio(), (f.Speed = 0.5 * f.OSpeed), (f.Attack = 50)) : f.PlayNormalballAudio();
			e < b &&
				((f.FreeSlowTime = b),
				oSym.addTask(
					1e3,
					(h, d) => {
						var i = $Z[h];
						i && i.FreeSlowTime === d && ((i.FreeSlowTime = 0), (i.Attack = 100), i.Speed && (i.Speed = i.OSpeed));
					},
					[f.id, b]
				));
			f.getHit0(f, c, g);
		},
	});
})();
