import { oPoleVaultingZombie } from "./oPoleVaultingZombie.js";
export var oCPoleVaultingZombie = InheritO(oPoleVaultingZombie, {
	EName: "oCPoleVaultingZombie",
	CName: "棒子僵尸",
	PicArr: (function () {
		var b = "images/Zombies/PoleVaultingZombie/";
		var a = "images/Zombies/wall/PoleVaultingZombie/";
		return [
			"images/Card/Zombies/PoleVaultingZombie.png",
			a + "0.gif",
			a + "PoleVaultingZombie.gif",
			a + "PoleVaultingZombieAttack.gif",
			a + "PoleVaultingZombieLostHead.gif",
			a + "PoleVaultingZombieLostHeadAttack.gif",
			a + "PoleVaultingZombieHead.gif" + $Random,
			a + "PoleVaultingZombieDie.gif" + $Random,
			b + "BoomDie.gif" + $Random,
			a + "PoleVaultingZombieWalk.gif",
			a + "PoleVaultingZombieLostHeadWalk.gif",
			a + "PoleVaultingZombieJump.gif",
			a + "PoleVaultingZombieJump2.gif",
			a + "1.gif",
		];
	})(),
	NormalAttack(d, b, g) {
		var f = $Z[d];
		var a = f.Ele;
		var c = f.EleShadow;
		var e = f.EleBody;
		e.src = "images/Zombies/wall/PoleVaultingZombie/PoleVaultingZombieJump.gif" + $Random + Math.random();
		PlaySound2("grassstep");
		SetHidden(c);
		f.isAttacking = 1;
		f.Altitude = 2;
		f.getFreeze = function () {
			f.getSnowPea(f, 20);
		};
		oSym.addTask(
			50,
			(h) => {
				$Z[h] && PlaySound2("polevault");
			},
			[d]
		);
		oSym.addTask(
			100,
			(m, j, i, l, n) => {
				var h = $Z[m];
				var k;
				var q;
				var r;
				h &&
					((k = $P[j]) && k.Stature > 0
						? ((h.AttackedRX = (h.X = (h.AttackedLX = h.ZX = q = k.AttackedRX) - h.beAttackedPointL) + h.beAttackedPointR),
							SetStyle(i, { left: h.X + "px" }),
							(n.src = "images/Zombies/wall/PoleVaultingZombie/PoleVaultingZombieWalk.gif"),
							SetVisible(l),
							(h.isAttacking = 0),
							(h.Altitude = 1),
							(h.OSpeed = h.Speed = 1.6),
							(h.NormalGif = 9),
							(h.LostHeadGif = 10),
							(h.NormalAttack = (r = CZombies.prototype).NormalAttack),
							(h.getCrushed = r.getCrushed),
							(h.getFreeze = r.getFreeze),
							(h.getRaven = r.getRaven))
						: ((h.ZX = h.AttackedLX = (h.X = (h.AttackedRX = g) - h.beAttackedPointR) + h.beAttackedPointL),
							SetStyle(i, { left: h.X + "px" }),
							(n.src = "images/Zombies/wall/PoleVaultingZombie/PoleVaultingZombieJump2.gif" + $Random + Math.random()),
							SetVisible(l),
							oSym.addTask(
								80,
								(s, v) => {
									var u = $Z[s];
									var t;
									u &&
										((v.src = "images/Zombies/wall/PoleVaultingZombie/PoleVaultingZombieWalk.gif"),
										(u.isAttacking = 0),
										(u.Altitude = 1),
										(u.OSpeed = u.Speed = 1.6),
										(u.NormalGif = 9),
										(u.LostHeadGif = 10),
										(u.NormalAttack = (t = CZombies.prototype).NormalAttack),
										(u.getCrushed = t.getCrushed),
										(u.getFreeze = t.getFreeze),
										(u.getRaven = t.getRaven));
								},
								[m, n]
							)));
			},
			[d, b, a, c, e]
		);
	},
});
